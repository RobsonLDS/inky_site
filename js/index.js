$(document).ready(function () {

    //----------------------
    //  BOTÂO DE SUBIR
    //----------------------

    const btn = $("#btnTopo");

    // Mostrar/ocultar ao rolar
    $(window).on("scroll", function () {
        if ($(this).scrollTop() > 100) {
            btn.addClass("show");
        } else {
            btn.removeClass("show");
        }
    });

    // Ação de voltar ao topo
    btn.on("click", function () {
        $("html, body").animate({ scrollTop: 0 }, 50);
    });

    //----------------------
    //  MENU DE HAMBURGUER
    //----------------------

    const $toggler = $('.navbar-toggler');
    const $menu    = $('#navbarContent');

    // Abrir/fechar menu com slide (via CSS max-height)
    $toggler.on('click', function () {
        $menu.toggleClass('show');

        const isShown = $menu.hasClass('show');
        $(this).attr('aria-expanded', String(isShown));
    });

    // Fecha o menu ao clicar em um link (apenas em telas pequenas)
    $('.navbar-nav .nav-link').on('click', function () {
        if ($(window).width() < 992) {
        $menu.removeClass('show');
        $toggler.attr('aria-expanded', 'false');
        }
    });

    //----------------------
    //  ANO ATUAL NO FOOTER
    //----------------------

    // Ano automático no rodapé
    $("#ano-atual").text(new Date().getFullYear());

    //----------------------
    //  SCROOL SPY
    //----------------------

    const $links   = $('.navbar-nav .nav-link');
    const sections = ['digitalizacao', 'valores', 'formatos', 'contato'];

    // --- SCROLLSPY SIMPLES ---
    const $window = $(window);
    const $navbar = $('.navbar');

    function atualizarLinkAtivo() {
        const scrollPos = $window.scrollTop();
        const windowHeight = $window.height();
        const pontoCentral = scrollPos + windowHeight / 2; // meio da tela

        let secaoAtual = null;

        sections.forEach(function (id) {
            const $sec = $('#' + id);
            if ($sec.length) {
                const topo = $sec.offset().top;
                const fundo = topo + $sec.outerHeight();

                // Se o centro da tela está dentro da seção → ela é a ativa
                if (pontoCentral >= topo && pontoCentral < fundo) {
                    secaoAtual = id;
                }
            }
        });

        if (secaoAtual) {
            $links.removeClass('active');
            $links.each(function () {
                if ($(this).attr('href') === '#' + secaoAtual) {
                    $(this).addClass('active');
                }
            });
        }
    }

    // Atualiza ao carregar e ao rolar
    atualizarLinkAtivo();
    $window.on('scroll', atualizarLinkAtivo);
});