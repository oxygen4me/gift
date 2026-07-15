const button = document.getElementById("cassetteButton");
const label = document.getElementById("cassetteLabel");

const voice = document.getElementById("voiceAudio");
const click = document.getElementById("clickAudio");

const finalImage = document.getElementById("finalImage");
const finalText = document.getElementById("finalText");

let playing = false;

button.addEventListener("click", async () => {

    if (playing) return;

    playing = true;

    button.disabled = true;

    label.textContent = "...";

    // Первый щелчок
    click.currentTime = 0;
    click.volume = 1;
    await click.play();

    // Ждём 2 секунды
    setTimeout(() => {

        voice.currentTime = 0;
        voice.play();

    }, 2000);

});


voice.onended = () => {

    // Через секунду после окончания
    setTimeout(() => {

        // Второй щелчок
        click.currentTime = 0;
        click.volume = 0.6;
        click.play();

        // Показываем финал
        setTimeout(() => {

            finalImage.classList.add("show-final");

            setTimeout(() => {

                finalText.classList.add("show-final");

            }, 600);

            label.textContent = "ещё раз";

            playing = false;

            button.disabled = false;

        }, 500);

    }, 1000);

};