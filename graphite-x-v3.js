
(function () {
    'use strict';

    var ID = 'graphite_x_v3';
    if (window[ID]) return;
    window[ID] = true;

    var cfg = {
        theme: 'graphite',
        focus: true,
        turbo: true,
        shield: true,
        strict: true
    };

    var style = document.createElement('style');
    style.id = ID;
    document.head.appendChild(style);

    function apply() {
        var colors = {
            graphite: '#202124',
            carbon: '#101112',
            titanium: '#35373a'
        };
        var bg = colors[cfg.theme] || colors.graphite;

        style.textContent = [
            'html,html body,html body .app{background:' + bg + '!important;background-image:none!important}',

            'html body .background,html body .background__one,html body .background__two,html body .background__fade{display:none!important;opacity:0!important}',

            'html body .menu{background:#17181a!important}',

            'html body .menu__item{border-radius:6px!important;color:#bfc1c5!important}',

            'html body .menu__item.focus,html body .menu__item.hover{background:#d1d3d6!important;color:#141517!important;outline:none!important}',

            'html body .card,html body .card.focus{outline:none!important;box-shadow:none!important}',

            'html body .card__view,html body .card__img{border-radius:7px!important;box-shadow:none!important}',

            'html body .card.focus .card__view:after,html body .card.hover .card__view:after{border:2px solid #e2e4e7!important;top:-4px!important;left:-4px!important;right:-4px!important;bottom:-4px!important;border-radius:10px!important;box-shadow:none!important}',

            'html body .card__title{color:#e4e5e7!important;font-weight:500!important}',

            'html body .card__vote{background:#151618!important;color:#eee!important;border-radius:4px!important;font-size:1.1em!important}',

            'html body .settings,html body .modal__content{background:#242527!important}',

            'html body .settings-param.focus{background:#d1d3d6!important;color:#141517!important;outline:none!important}',

            '.gx3-hidden{display:none!important}',

            cfg.focus ?
            '.card__img{opacity:.86}.card.focus .card__img,.card.hover .card__img{opacity:1}' : '',

            cfg.turbo ?
            '.card,.card__view,.card__img,.menu__item{animation:none!important;transition:none!important}' : ''

        ].join('\n');

        filter();
    }

    var UA = /(^|[^a-zа-яіїєґ0-9])(ukr|ukrainian|ua|укр|українськ[а-яіїєґ]*)(?=$|[^a-zа-яіїєґ0-9])/i;

    var RU = /(^|[^a-zа-яіїєґ0-9])(rus|russian|ru|рус|рос|русск[а-я]*|російськ[а-яіїєґ]*)(?=$|[^a-zа-яіїєґ0-9])/i;

    function filter() {
        var items = document.querySelectorAll(
            '.torrent-item,.torrent__item'
        );

        for (var i = 0; i < items.length; i++) {
            var el = items[i];
            var title = el.querySelector(
                '.torrent-item__title'
            );
            var text = title ?
                title.textContent : el.textContent;

            var hide = cfg.shield &&
                (RU.test(text) ||
                (cfg.strict && !UA.test(text)));

            if (hide) {
                el.classList.add('gx3-hidden');
            } else {
                el.classList.remove('gx3-hidden');
            }
        }
    }

    function readSettings() {
        var storage = window.Lampa.Storage;

        Object.keys(cfg).forEach(function (k) {
            var value = storage.field('gx3_' + k);

            if (value !== undefined &&
                value !== null) {
                cfg[k] = value;
            }
        });

        apply();
    }

    function init() {
        var api = window.Lampa.SettingsApi;

        api.addComponent({
            component: ID,
            name: 'GRAPHITE X v3 / UA Shield',
            icon: '<svg viewBox="0 0 24 24" width="24" height="24"><path fill="currentColor" d="M12 2 3 6v6c0 5 9 10 9 10s9-5 9-10V6z"/></svg>'
        });

        api.addParam({
            component: ID,
            param: {
                name: 'gx3_theme',
                type: 'select',
                values: {
                    graphite: 'Graphite',
                    carbon: 'Carbon',
                    titanium: 'Titanium'
                },
                default: 'graphite'
            },
            field: {name: 'Колір інтерфейсу'},
            onChange: readSettings
        });

        function toggle(k, name) {
            api.addParam({
                component: ID,
                param: {
                    name: 'gx3_' + k,
                    type: 'trigger',
                    default: true
                },
                field: {name: name},
                onChange: readSettings
            });
        }

        toggle('focus', 'Smart Focus');
        toggle('turbo', 'Turbo Mode');
        toggle('shield', 'UA Shield');
        toggle('strict', 'Лише українські роздачі');

        readSettings();

        console.log('GRAPHITE X v3: READY');

        if (Lampa.Noty && Lampa.Noty.show) {
            Lampa.Noty.show('GRAPHITE X v3 активовано');
        }
    }

    apply();

    var pending = false;

    if (window.MutationObserver) {
        new MutationObserver(function () {
            if (pending) return;
            pending = true;
            setTimeout(function () {
                pending = false;
                filter();
            }, 250);
        }).observe(document.documentElement, {
            childList: true,
            subtree: true
        });
    }

    var attempts = 0;

    var timer = setInterval(function () {
        if (window.Lampa &&
            Lampa.SettingsApi &&
            Lampa.Storage &&
            Lampa.Storage.field) {
            clearInterval(timer);
            try {
                init();
            } catch (e) {
                console.error('GRAPHITE X v3:', e);
            }
        } else if (++attempts > 120) {
            clearInterval(timer);
        }
    }, 500);

})();
