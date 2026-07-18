// ==UserScript==
// @name         MOTA 全件コピー
// @namespace    mota-helper
// @version      1.0
// @description  MOTA案件をURL付きで一括コピー
// @match        https://autoc-one.jp/ullo/shop/mypage/*
// @grant        none
// ==/UserScript==

(function () {

    'use strict';

    function buildText() {

    const cards = document.querySelectorAll(
        '#carBidList > li'
    );

    let result = '';

    cards.forEach(card => {

        const text = card.innerText.trim();

        const memo = card.querySelector(
            'textarea'
        )?.value || '';

        const link = card.querySelector(
            'a[href*="/assessment/car/"]'
        );

        const url = link
            ? link.href
            : '';

        result +=
            '案件URL\n' +
            url +
            '\n\n' +
            text +
            '\n' +
            memo +
            '\n\n';
    });

    return result;
}

    async function copyAll() {

        const result = buildText();

        if (!result) {

            alert(
                '案件を取得できませんでした'
            );

            return;
        }

        try {

            await navigator.clipboard.writeText(
                result
            );

            alert(
                '表示中の案件をコピーしました'
            );

        } catch (error) {

            console.error(error);

            alert(
                'コピーに失敗しました'
            );
        }
    }

    function createButton() {

        if (
            document.getElementById(
                'mota-copy-btn'
            )
        ) {
            return;
        }

        const button =
            document.createElement(
                'button'
            );

        button.id = 'mota-copy-btn';

        button.textContent =
            '全件コピー';

        Object.assign(
            button.style,
            {

                position: 'fixed',

                right: '20px',

                bottom: '100px',

                zIndex: '999999',

                background: '#d32f2f',

                color: '#fff',

                border: 'none',

                borderRadius: '10px',

                padding: '14px 22px',

                fontSize: '16px',

                fontWeight: 'bold',

                cursor: 'pointer',

                boxShadow:
                    '0 2px 10px rgba(0,0,0,0.3)'

            }
        );

        button.addEventListener(
            'click',
            copyAll
        );

        document.body.appendChild(
            button
        );
    }

    const observer =
        new MutationObserver(
            () => {

                if (
                    document.querySelector(
                        '#carBidList'
                    )
                ) {

                    createButton();
                }
            }
        );

    observer.observe(
        document.body,
        {

            childList: true,

            subtree: true
        }
    );

})();
