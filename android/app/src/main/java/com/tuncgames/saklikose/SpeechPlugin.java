package com.tuncgames.saklikose;

import android.speech.tts.TextToSpeech;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import java.util.Locale;

/**
 * Speaks English words with the device's own text-to-speech engine (offline, on-device).
 * No audio is recorded and nothing leaves the device.
 */
@CapacitorPlugin(name = "Speech")
public class SpeechPlugin extends Plugin implements TextToSpeech.OnInitListener {
    private TextToSpeech tts;
    private boolean initialized = false;
    private boolean ready = false;
    private String pending = null;

    @Override
    public void load() {
        tts = new TextToSpeech(getContext(), this);
    }

    @Override
    public void onInit(int status) {
        initialized = true;
        if (status != TextToSpeech.SUCCESS || tts == null) return;
        int result = tts.setLanguage(Locale.US);
        if (result == TextToSpeech.LANG_MISSING_DATA || result == TextToSpeech.LANG_NOT_SUPPORTED) {
            result = tts.setLanguage(Locale.UK);
        }
        ready = result != TextToSpeech.LANG_MISSING_DATA && result != TextToSpeech.LANG_NOT_SUPPORTED;
        if (!ready) return;
        tts.setSpeechRate(0.85f);
        if (pending != null) {
            tts.speak(pending, TextToSpeech.QUEUE_FLUSH, null, "word");
            pending = null;
        }
    }

    @PluginMethod
    public void speak(PluginCall call) {
        String text = call.getString("text", "");
        JSObject result = new JSObject();
        if (text == null || text.isEmpty() || tts == null || initialized && !ready) {
            result.put("spoken", false);
            call.resolve(result);
            return;
        }
        if (!initialized) {
            pending = text; // engine still starting: speak as soon as it is ready
        } else {
            tts.speak(text, TextToSpeech.QUEUE_FLUSH, null, "word");
        }
        result.put("spoken", true);
        call.resolve(result);
    }

    @PluginMethod
    public void stop(PluginCall call) {
        pending = null;
        if (tts != null) tts.stop();
        call.resolve();
    }

    @Override
    protected void handleOnPause() {
        pending = null;
        if (tts != null) tts.stop();
    }

    @Override
    protected void handleOnDestroy() {
        if (tts != null) {
            tts.stop();
            tts.shutdown();
            tts = null;
        }
    }
}
