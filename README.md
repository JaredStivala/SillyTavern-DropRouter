# DropRouter for SillyTavern

Adds **DropRouter** to SillyTavern's Chat Completion sources.

[DropRouter](https://droprouter.com) is one API for GPT, Claude, Gemini, and more. You use one key and one prepaid balance, and see each model's live price before you pick it. Requests go through third-party suppliers that run the models.

## Requirements

- SillyTavern 1.20.0 or newer.
- A DropRouter key: <https://droprouter.com/#api-keys>

## Install

1. In SillyTavern, open **Extensions > Install extension**.
2. Paste this URL and confirm:

   ```
   https://github.com/JaredStivala/SillyTavern-DropRouter
   ```

## Connect

1. Open **API Connections** and set **API** to **Chat Completion**.
2. Under **Chat Completion Source**, pick **DropRouter** in the **Custom Providers** group.
3. Enter your key and choose a model.
4. Click **Connect**, then **Test Message**. SillyTavern sends a short paid message to check the key.

Prices for every model: <https://droprouter.com/models>

## Good to know

- The model list holds only live chat models. It is loaded without a key when SillyTavern starts.
- SillyTavern keeps the list it had when you first picked DropRouter. To refresh it, turn on **Advanced** and click **Reset provider defaults**, or type a new model ID.
- Text only for now. Turn off sending images in the chat settings, or the request is refused.
- Stop strings, penalties, seed, Top K and logit bias are not sent. SillyTavern still trims stop strings from the reply itself.
- Temperature and Top P are used by models that support them and ignored by the others.
- Character names are written into the message text, because the API takes messages without a name field.
- If a model refuses the chosen **Reasoning Effort**, set it to **Auto**.

The extension never reads or stores your key and never connects on its own.

## Support

- Documentation: <https://droprouter.com/docs>
- Help: <support@droprouter.com>
- Problems with SillyTavern itself belong in the [SillyTavern issue tracker](https://github.com/SillyTavern/SillyTavern/issues).

## License

AGPL-3.0. Based on the [SillyTavern provider extension example](https://github.com/SillyTavern/Extension-ProviderExample). DropRouter is independent and not affiliated with SillyTavern or the model makers.
