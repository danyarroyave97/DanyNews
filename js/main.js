$(document).ready(function(){
    
    // 1. Inicialización de BxSlider
    $('.bxslider').bxSlider({
        mode: 'fade',
        captions: true,
        slideWidth: 700,
        responsive: true,
        adaptiveHeight: false
    });

    // 2. LÓGICA DEL BUSCADOR (DOM + jQuery)
    $('#buscador form').submit(function(e){
        e.preventDefault(); // Evita la recarga de página

        var palabraBuscada = $('#buscador input[type="text"]').val().toLowerCase().trim();

        if(palabraBuscada === "") {
            $('.post').show(); 
            return; 
        }

        let contadorCoincidencias = 0;

        $('.post').each(function(){
            var textoPost = $(this).text().toLowerCase();

            if(textoPost.indexOf(palabraBuscada) !== -1) {
                $(this).show();
                contadorCoincidencias++;
            } else {
                $(this).hide();
            }
        });

        // Desplazamiento suave al primer post encontrado
        if (contadorCoincidencias > 0) {
            var primerPostVisible = $('.post:visible').first();
            var posicionPost = primerPostVisible.offset().top;

            $('html, body').animate({
                scrollTop: posicionPost - 20 
            }, 600); 
        }

        // Aviso si no hay resultados
        if (contadorCoincidencias === 0) {
            $('.post').show();
            alert("No se encontraron noticias relacionadas con: " + palabraBuscada);
        }
    });

    // 3. INICIO DE SESIÓN Y PERSISTENCIA (LocalStorage)
    var usuarioValido = "admin";
    var passwordValido = "1234";

    function comprobarSesion() {
        var usuarioGuardado = localStorage.getItem('usuarioActivo');

        if (usuarioGuardado) {
            $('#login-form').hide();               
            $('#btn-logout').show();               
            $('#nombre-usuario-sidebar').text("Usuario: " + usuarioGuardado); 
            $('#mensaje-login').text("¡Bienvenido, " + usuarioGuardado + "!").css("color", "green");
        } else {
            $('#login-form').show();               
            $('#btn-logout').hide();               
            $('#nombre-usuario-sidebar').text(""); 
            $('#mensaje-login').text("");          
        }
    }

    // Comprobar estado al cargar
    comprobarSesion();

    // Manejar envío de inicio de sesión
    $('#login-form').submit(function(e){
        e.preventDefault(); 

        var usuarioIngresado = $('#usuario').val().trim();
        var passwordIngresado = $('#password').val().trim();
        var $mensajeLogin = $('#mensaje-login');

        if(usuarioIngresado === "" || passwordIngresado === "") {
            $mensajeLogin.text("Por favor, completa todos los campos.").css("color", "red");
            return;
        }

        if(usuarioIngresado === usuarioValido && passwordIngresado === passwordValido) {
            localStorage.setItem('usuarioActivo', usuarioIngresado);
            $('#usuario').val('');
            $('#password').val('');
            comprobarSesion();
        } else {
            $mensajeLogin.text("Usuario o contraseña incorrectos.").css("color", "red");
        }
    });

    // Manejar el botón de Cerrar sesión
    $('#btn-logout').click(function(){
        localStorage.removeItem('usuarioActivo');
        comprobarSesion();
    });

});