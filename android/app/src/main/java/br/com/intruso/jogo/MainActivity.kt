package br.com.intruso.jogo

import android.annotation.SuppressLint
import android.content.ActivityNotFoundException
import android.content.Intent
import android.net.Uri
import android.os.Bundle
import android.util.Base64
import android.view.WindowManager
import android.webkit.JavascriptInterface
import android.webkit.ValueCallback
import android.webkit.WebChromeClient
import android.webkit.WebResourceRequest
import android.webkit.WebResourceResponse
import android.webkit.WebSettings
import android.webkit.WebView
import android.widget.FrameLayout
import androidx.activity.OnBackPressedCallback
import androidx.activity.result.contract.ActivityResultContracts
import androidx.appcompat.app.AppCompatActivity
import androidx.core.content.FileProvider
import androidx.core.view.ViewCompat
import androidx.core.view.WindowInsetsCompat
import androidx.webkit.WebViewAssetLoader
import androidx.webkit.WebViewClientCompat
import com.google.android.play.core.review.ReviewManagerFactory
import org.json.JSONObject
import java.io.File

/**
 * Abre o jogo em tela cheia. As telas vêm de dentro do app (assets/www, servidas em https://appassets.androidplatform.net),
 * então abrem na hora e o modo 1 celular funciona sem internet; só as salas usam o servidor.
 * Liga ao jogo: anúncios, compras, compartilhar, avaliação na loja e links de convite (wiapps.com.br/intruso/?sala=ABCD).
 */
class MainActivity : AppCompatActivity() {

    companion object {
        private const val HOST = "appassets.androidplatform.net"
        private const val HOME = "https://$HOST/assets/www/intruso/index.html"
        private const val LOJA = "https://play.google.com/store/apps/details?id=br.com.intruso.jogo"
    }

    private lateinit var web: WebView
    private lateinit var ads: AdsManager
    private lateinit var billing: BillingManager
    private lateinit var loader: WebViewAssetLoader

    // "Usar minha foto": o navegador embutido só abre a galeria se o app atender o pedido de arquivo
    private var fotoCb: ValueCallback<Array<Uri>>? = null
    private val pegarFoto = registerForActivityResult(ActivityResultContracts.GetContent()) { uri ->
        fotoCb?.onReceiveValue(uri?.let { arrayOf(it) })
        fotoCb = null
    }

    @SuppressLint("SetJavaScriptEnabled")
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        window.addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON)   // celular largado na mesa não apaga no meio da rodada

        val root = FrameLayout(this)
        root.setBackgroundColor(0xFF3B49F0.toInt())
        web = WebView(this)
        root.addView(web, FrameLayout.LayoutParams(-1, -1))
        setContentView(root)
        // Android 15+ desenha atrás das barras do sistema: empurra o jogo para dentro delas (e para cima do teclado).
        ViewCompat.setOnApplyWindowInsetsListener(root) { v, insets ->
            val bars = insets.getInsets(WindowInsetsCompat.Type.systemBars() or WindowInsetsCompat.Type.ime())
            v.setPadding(bars.left, bars.top, bars.right, bars.bottom)
            WindowInsetsCompat.CONSUMED
        }

        ads = AdsManager(this, ::emit)
        billing = BillingManager(this, ::emit)
        loader = WebViewAssetLoader.Builder().addPathHandler("/assets/", WebViewAssetLoader.AssetsPathHandler(this)).build()

        web.settings.apply {
            javaScriptEnabled = true
            domStorageEnabled = true            // o perfil do jogador fica no localStorage
            allowFileAccess = false
            allowContentAccess = false
            mediaPlaybackRequiresUserGesture = true
            cacheMode = WebSettings.LOAD_DEFAULT
        }
        web.setBackgroundColor(0xFF3B49F0.toInt())
        web.addJavascriptInterface(Bridge(), "AndroidApp")
        web.webViewClient = object : WebViewClientCompat() {
            override fun shouldInterceptRequest(view: WebView, request: WebResourceRequest): WebResourceResponse? =
                loader.shouldInterceptRequest(request.url)

            override fun shouldOverrideUrlLoading(view: WebView, request: WebResourceRequest): Boolean {
                val url = request.url
                if (url.host == HOST) return false
                openExternal(url)                // qualquer outro endereço (WhatsApp, loja…) abre fora do jogo
                return true
            }
        }

        web.webChromeClient = object : WebChromeClient() {
            override fun onShowFileChooser(view: WebView, cb: ValueCallback<Array<Uri>>, params: FileChooserParams): Boolean {
                fotoCb?.onReceiveValue(null)
                fotoCb = cb
                return try { pegarFoto.launch("image/*"); true } catch (_: Exception) { fotoCb = null; false }
            }
        }

        onBackPressedDispatcher.addCallback(this, object : OnBackPressedCallback(true) {
            override fun handleOnBackPressed() {
                if (web.canGoBack()) { web.goBack(); return }      // ex.: voltou da política de privacidade
                // o jogo fecha o que estiver aberto (perfil, QR…); se não tiver nada, o app vai para trás sem derrubar a sala
                web.evaluateJavascript("(window.onVoltar&&window.onVoltar())?'1':'0'") { r ->
                    if (r?.contains("1") != true) moveTaskToBack(true)
                }
            }
        })

        if (savedInstanceState != null) web.restoreState(savedInstanceState)
        else web.loadUrl(HOME + (salaDo(intent)?.let { "?sala=$it&entrar=1" } ?: ""))
    }

    /** Link de convite tocado com o app já aberto. */
    override fun onNewIntent(intent: Intent) {
        super.onNewIntent(intent)
        val sala = salaDo(intent) ?: return
        web.evaluateJavascript("window.abrirSala&&window.abrirSala('$sala')", null)
    }

    /** Código da sala de https://wiapps.com.br/intruso/?sala=ABCD ou intruso://sala/ABCD (só letras/números, 4). */
    private fun salaDo(intent: Intent?): String? {
        val d = intent?.data ?: return null
        val bruto = if (d.scheme == "intruso") d.lastPathSegment else d.getQueryParameter("sala")
        return bruto?.uppercase()?.filter { it in 'A'..'Z' || it in '0'..'9' }?.takeIf { it.length == 4 }
    }

    override fun onSaveInstanceState(outState: Bundle) { super.onSaveInstanceState(outState); web.saveState(outState) }
    override fun onResume() { super.onResume(); web.onResume(); billing.refresh() }
    override fun onPause() { web.onPause(); super.onPause() }
    override fun onDestroy() { billing.close(); web.destroy(); super.onDestroy() }

    /** Envia um evento para o jogo (window.onMonet). */
    private fun emit(o: JSONObject) {
        web.post { web.evaluateJavascript("window.onMonet&&window.onMonet($o)", null) }
    }

    private fun openExternal(uri: Uri) {
        val ok = uri.scheme == "https" || uri.scheme == "http" || uri.scheme == "market" || uri.scheme == "whatsapp"
        if (!ok) return
        try {
            startActivity(Intent(Intent.ACTION_VIEW, uri).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK))
        } catch (_: ActivityNotFoundException) {
            // sem app da Play Store (ou do WhatsApp): tenta pelo navegador
            if (uri.scheme == "market") openExternal(Uri.parse(LOJA))
        } catch (_: Exception) { }
    }

    /** Só aceita chamadas vindas das telas do próprio app. */
    private fun trusted(): Boolean = Uri.parse(web.url ?: "").host == HOST

    inner class Bridge {
        @JavascriptInterface fun init() = runOnUiThread { if (trusted()) { ads.init(); billing.start() } }
        @JavascriptInterface fun showInterstitial() = runOnUiThread { if (trusted()) ads.showInterstitial() }
        @JavascriptInterface fun showRewarded() = runOnUiThread { if (trusted()) ads.showRewarded() }
        @JavascriptInterface fun buy(id: String) = runOnUiThread { if (trusted()) billing.buy(id) }
        @JavascriptInterface fun openUrl(url: String) = runOnUiThread { if (trusted()) openExternal(Uri.parse(url)) }
        @JavascriptInterface fun versao(): Int = BuildConfig.VERSION_CODE

        /** Janela de avaliação do Google, sem sair do jogo. O Google decide se e quando mostra (tem cota). */
        @JavascriptInterface fun review() = runOnUiThread {
            if (!trusted()) return@runOnUiThread
            val m = ReviewManagerFactory.create(this@MainActivity)
            m.requestReviewFlow().addOnCompleteListener { t ->
                if (t.isSuccessful && !isFinishing) m.launchReviewFlow(this@MainActivity, t.result)
            }
        }

        @JavascriptInterface fun share(text: String) = runOnUiThread {
            if (!trusted()) return@runOnUiThread
            val send = Intent(Intent.ACTION_SEND).setType("text/plain").putExtra(Intent.EXTRA_TEXT, text.take(1000))
            startActivity(Intent.createChooser(send, null))
        }

        /** Vídeo da noite (mp4/webm) gerado no jogo: salva no cache e abre o "compartilhar" do Android. */
        @JavascriptInterface fun shareFile(base64: String, mime: String, name: String, text: String) = runOnUiThread {
            if (!trusted() || base64.length > 40_000_000) return@runOnUiThread
            val tipo = if (mime.startsWith("video/webm")) "video/webm" else "video/mp4"
            try {
                val dir = File(cacheDir, "shared").apply { mkdirs() }
                val file = File(dir, if (tipo == "video/webm") "intruso-momentos.webm" else "intruso-momentos.mp4")
                file.writeBytes(Base64.decode(base64, Base64.DEFAULT))
                val uri = FileProvider.getUriForFile(this@MainActivity, "$packageName.files", file)
                val send = Intent(Intent.ACTION_SEND).setType(tipo).putExtra(Intent.EXTRA_STREAM, uri)
                    .putExtra(Intent.EXTRA_TEXT, text.take(300)).addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION)
                startActivity(Intent.createChooser(send, null))
            } catch (_: Exception) { }
        }

        @JavascriptInterface fun shareImage(base64Png: String, text: String) = runOnUiThread {
            if (!trusted() || base64Png.length > 8_000_000) return@runOnUiThread
            try {
                val dir = File(cacheDir, "shared").apply { mkdirs() }
                val file = File(dir, "intruso-resultado.png")
                file.writeBytes(Base64.decode(base64Png, Base64.DEFAULT))
                val uri = FileProvider.getUriForFile(this@MainActivity, "$packageName.files", file)
                val send = Intent(Intent.ACTION_SEND).setType("image/png").putExtra(Intent.EXTRA_STREAM, uri)
                    .putExtra(Intent.EXTRA_TEXT, text.take(1000)).addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION)
                startActivity(Intent.createChooser(send, null))
            } catch (_: Exception) { }
        }
    }
}
