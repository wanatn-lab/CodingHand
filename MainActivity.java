package play.kajucode.island;
import android.app.Activity;
import android.os.Bundle;
import android.webkit.*;

public final class MainActivity extends Activity {
    private WebView game;
    @Override public void onCreate(Bundle state) {
        super.onCreate(state);
        getWindow().setStatusBarColor(0xff185779);
        game = new WebView(this);
        WebSettings settings = game.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setAllowContentAccess(false);
        settings.setAllowFileAccess(false);
        settings.setBlockNetworkLoads(true);
        game.setWebViewClient(new WebViewClient() {
            @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
                return true;
            }
        });
        setContentView(game);
        game.loadUrl("file:///android_asset/index.html");
    }
    @Override protected void onPause() { game.evaluateJavascript("setAppPaused(true)", null); game.onPause(); super.onPause(); }
    @Override protected void onResume() { super.onResume(); game.onResume(); game.evaluateJavascript("typeof setAppPaused === 'function' && setAppPaused(false)", null); }
    @Override protected void onDestroy() { game.destroy(); super.onDestroy(); }
}
