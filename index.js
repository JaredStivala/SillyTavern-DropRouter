/**
 * DropRouter provider for SillyTavern.
 * Based on the SillyTavern provider extension example (AGPL-3.0):
 * https://github.com/SillyTavern/Extension-ProviderExample
 *
 * It only describes the connection. It never connects on its own and never reads or stores a key.
 */

/* global SillyTavern */

const LOG_PREFIX = '[Provider: DropRouter]';
const API_ROOT = 'https://droprouter.com/v1';

/** Offered until the live list has loaded, or when it cannot be loaded. */
const STARTER_MODELS = [
    { id: 'claude-sonnet-5-6', label: 'Claude Sonnet 5.6' },
    { id: 'claude-opus-5-6', label: 'Claude Opus 5.6' },
    { id: 'gpt-6.3-astra', label: 'GPT-6.3 Astra' },
    { id: 'gemini-helium', label: 'Gemini Helium' },
    { id: 'deepseek-v4.1-flash', label: 'DeepSeek V4.1 Flash' },
    { id: 'glm-5.3', label: 'GLM 5.3' },
    { id: 'kimi-k3', label: 'Kimi K3' },
];

/** Settings SillyTavern may send that DropRouter refuses or ignores. The server removes them from each request. */
const REMOVED_FIELDS = [
    'stop', 'logit_bias', 'logprobs', 'top_logprobs', 'top_k', 'verbosity',
    'frequency_penalty', 'presence_penalty', 'seed', 'n',
];

function definition(suggestions) {
    return {
        label: 'DropRouter',
        defaults: {
            custom_url: API_ROOT,
            custom_exclude_body: REMOVED_FIELDS.map(field => `- ${field}`).join('\n'),
            // DropRouter takes messages without a name. This puts the names into the text and keeps tool calls.
            custom_prompt_post_processing: 'merge_tools',
        },
        // The API lists image, video and embedding models too, so the chat models are picked out below.
        models: { mode: 'manual', suggestions },
        auth: { mode: 'bearer', required: true },
        controls: {
            hide: ['frequency_penalty', 'presence_penalty', 'seed', 'n', 'logit_bias', 'verbosity', 'top_k'],
            show: [],
        },
        documentationUrl: 'https://github.com/JaredStivala/SillyTavern-DropRouter#readme',
        supportUrl: 'https://droprouter.com/docs',
        note: 'Create a key at droprouter.com/#api-keys. Prices: droprouter.com/models',
    };
}

let registration = null;

/** Reads the public model list, which needs no key, and keeps the live chat models. */
async function loadChatModels() {
    const response = await fetch(`${API_ROOT}/models`);
    if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
    }
    const { data } = await response.json();
    return data
        .filter(model => model.type === 'chat' && model.status === 'live')
        .map(model => ({ id: model.id, label: model.name || model.id }))
        .sort((a, b) => a.label.localeCompare(b.label));
}

/** Runs on "activate" and "enable". Both can fire, so registering twice must be harmless. */
export function onActivate() {
    if (registration) {
        return;
    }

    const { customProviders } = SillyTavern.getContext();
    if (!customProviders || customProviders.apiVersion !== 1) {
        console.warn(`${LOG_PREFIX} SillyTavern 1.20.0 or newer is needed. Nothing was added.`);
        return;
    }

    let current;
    try {
        current = registration = customProviders.register('droprouter', definition(STARTER_MODELS));
    } catch (error) {
        console.error(`${LOG_PREFIX} Could not register the provider:`, error);
        return;
    }

    loadChatModels().then(models => {
        // The extension may have been disabled while the list was loading.
        if (models.length && registration === current) {
            current.update(definition(models));
        }
    }).catch(error => console.warn(`${LOG_PREFIX} Could not load the model list, keeping the short one:`, error));
}

/** Runs on "disable", "delete" and "clean". Connections the user saved keep working. */
export function onDisable() {
    registration?.unregister();
    registration = null;
}
