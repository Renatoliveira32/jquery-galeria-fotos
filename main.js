$(document).ready(function () {
    $('header button').click(function () {
        $('form').slideToggle();
    });

    $('#botao-cancelar').click(function () {
        $('form').slideUp();
    });

    $('form').on('submit', function (e) {
        e.preventDefault();

        const $input = $(this).find('input[type="url"]');
        const url = $input.val().trim();

        if (!url) {
            alert('Informe a URL da imagem.');
            return;
        }

        try {
            new URL(url);
        } catch (err) {
            alert('URL inválida. Verifique e tente novamente.');
            return;
        }

        const novoItem = $(`
            <li style="display: none;">
                <img src="${url}" alt="Imagem adicionada pelo usuário">
                <div class="overlay-imagem-link">
                    <a href="${url}" title="Ver imagem em tamanho real" target="_blank">
                        Ver imagem em tamanho real
                    </a>
                </div>
            </li>
        `);

        $('ul').append(novoItem);
        $(novoItem).fadeIn(1000);

        $(this).trigger('reset');
        $(this).slideUp();

        console.log('Imagem adicionada:', url);
    });
});

