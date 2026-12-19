
/* GRAPHITE X v2.0 - Visual Fix */
(function () {
    var style = document.createElement('style');
    style.id = 'graphite-x-v2';
    style.textContent = `
        body, .app {
            background: #202123 !important;
        }

        .background {
            opacity: 0 !important;
            background: none !important;
        }

        .menu {
            background: #151618 !important;
        }

        .menu__item {
            border-radius: 8px !important;
            color: #bcbec2 !important;
        }

        .menu__item.focus {
            background: #383a3e !important;
            color: #ffffff !important;
            outline: none !important;
            box-shadow: none !important;
        }

        .card, .card.focus {
            outline: none !important;
            box-shadow: none !important;
            opacity: 1 !important;
        }

        .card__view, .card__img {
            border-radius: 8px !important;
        }

        .card__view::after {
            border: none !important;
            box-shadow: none !important;
        }

        .card.focus .card__view {
            outline: none !important;
            box-shadow: 0 0 0 2px #d8dadd !important;
        }

        .card__title {
            color: #dedfe1 !important;
            font-weight: 500 !important;
        }

        .card__age {
            color: #929499 !important;
        }

        .card__vote {
            background: #191a1c !important;
            color: #eeeeee !important;
            border-radius: 4px !important;
        }

        .head {
            background: transparent !important;
        }

        .settings, .modal__content {
            background: #242527 !important;
        }

        .settings-param.focus {
            background: #3b3d40 !important;
            color: #ffffff !important;
            outline: none !important;
        }
    `;
    document.head.appendChild(style);
})();
