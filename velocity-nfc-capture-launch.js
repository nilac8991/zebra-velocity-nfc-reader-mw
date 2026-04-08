// NFC Badge Reader - Velocity Script
// Listens for a HW key press (F1), launches the NFC middleware app
// via launchForResult, and injects the captured Tag ID into the
// web page input field with id="tagId".

// -- Configuration --
var HW_KEY = "E042";
var NFC_PACKAGE = "com.nilac.zebra.nfccapture";
var NFC_CLASS = NFC_PACKAGE + ".MainActivity";
var NFC_ACTION = NFC_PACKAGE + ".CAPTURE";
var INPUT_FIELD_ID = "tagId";

// -- HW key binding --
WLEvent.onKey(HW_KEY, function(event) {
    Logger.info("NFC Script: HW key pressed, launching middleware...");
    View.toast("Hold badge near reader...", true);

    Action.launchForResult(
        {
            action: NFC_ACTION,
            package: NFC_PACKAGE,
            class: NFC_CLASS
        },
        function(resultIntent) {
            Logger.debug("NFC Script: Callback received, result code = " + resultIntent.result);

            // result -1 = RESULT_OK, 0 = RESULT_CANCELED
            if (resultIntent.result === -1) {
                var tagId = "";

                // Extract the tag_id extra from the result intent
                for (var i = 0; i < resultIntent.extras.length; i++) {
                    if (resultIntent.extras[i].name === "tag_id") {
                        tagId = resultIntent.extras[i].value;
                        break;
                    }
                }

                if (tagId) {
                    Logger.info("NFC Script: Tag ID received: " + tagId);

                    // Use the value accordingly inside your script
                    View.toast("Badge: " + tagId, true);
                } else {
                    Logger.warn("NFC Script: Result OK but no tag_id extra found");
                    View.toast("Read error: no tag ID", true);
                }
            } else {
                Logger.info("NFC Script: Cancelled or timed out (code " + resultIntent.result + ")");
                View.toast("NFC read cancelled", true);
            }
        }
    );

    event.eventHandled = true;
});

Logger.info("NFC Script: Loaded, listening on key 0x" + HW_KEY.toString(16).toUpperCase());