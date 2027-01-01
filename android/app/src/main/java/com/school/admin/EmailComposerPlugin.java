package com.school.admin;

import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.net.Uri;

import androidx.core.content.FileProvider;

import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

import java.io.File;

/**
 * ملحق أصلي (Capacitor Plugin) لفتح تطبيق البريد و إرسال نسخة احتياطية (ملف JSON) كمرفق.
 *
 * الاستخدام من الويب:
 *   Capacitor.Plugins.EmailComposer.compose({ recipient, subject, body, filePath })
 */
@CapacitorPlugin(name = "EmailComposer")
public class EmailComposerPlugin extends Plugin {

    @PluginMethod
    public void compose(PluginCall call) {
        String recipient = call.getString("recipient", "");
        String subject = call.getString("subject", "");
        String body = call.getString("body", "");
        String filePath = call.getString("filePath", "");

        File file = new File(filePath);
        if (!file.exists()) {
            call.reject("Backup file not found");
            return;
        }

        Uri uri = FileProvider.getUriForFile(
                getContext(),
                getContext().getPackageName() + ".fileprovider",
                file
        );

        Intent intent = new Intent(Intent.ACTION_SEND);
        intent.setType("application/json");

        if (!recipient.isEmpty()) {
            intent.putExtra(Intent.EXTRA_EMAIL, new String[]{ recipient });
        }
        intent.putExtra(Intent.EXTRA_SUBJECT, subject);
        intent.putExtra(Intent.EXTRA_TEXT, body);
        intent.putExtra(Intent.EXTRA_STREAM, uri);
        intent.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);

        try {
            getActivity().startActivity(Intent.createChooser(intent, subject));
            JSObject result = new JSObject();
            result.put("opened", true);
            call.resolve(result);
        } catch (ActivityNotFoundException e) {
            call.reject("No mail app available");
        }
    }
}
