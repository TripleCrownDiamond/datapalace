export const clip = (value, max = 180) => {
    if (!value) return '';
    if (value.length <= max) return value;

    return `${value.slice(0, max - 1).trimEnd()}...`;
};

export const splitWords = (value = '') => value.split(/\s+/).filter(Boolean);

export const wordsCount = (value = '') => splitWords(value).length;

export const serviceIconFor = (slug = '') => {
    const map = {
        localization: 'lucide:globe',
        'multilingual-translation-services': 'lucide:languages',
        'machine-translation-post-editing-mtpe': 'lucide:bot',
        'proofreading-and-editing': 'lucide:file-check-2',
        transcription: 'lucide:audio-lines',
        interpretation: 'lucide:headphones',
        'multilingual-customer-support-service': 'lucide:messages-square',
        'data-annotation': 'lucide:tags',
        'subtitling-and-voiceover': 'lucide:captions',
        'content-writing': 'lucide:pen-tool',
        'data-entry-management': 'lucide:database',
        'qa-testing': 'lucide:shield-check',
    };

    return map[slug] || 'lucide:sparkles';
};
