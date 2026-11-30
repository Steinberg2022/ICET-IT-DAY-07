let number = Math.floor(Math.random() * 10) + 1;
let count = 2;
function btnCheckGuess() {
    let guess = document.getElementById("txtGuess").value;
    if(guess == number){
       Swal.fire({
            title: "Sweet!",
            text: "YOU WIN.",
            imageUrl: "https://i.pinimg.com/736x/23/fb/10/23fb102891de10365f7747025833cd6a.jpg",
            imageWidth: 400,
            imageHeight: 400,
            imageAlt: "Custom image"
        });
        Math.floor(Math.random() * 10) + 1;
    }else{
        if(count != 0){
            Swal.fire({
                icon: "error",
                title: "Oops...",
                text: "Wrong guess !",
                footer : `<font size = "20px">only <b>${count--}</b> tries remaining</font>`
            });
        }else{
            number = Math.floor(Math.random() * 10) + 1;
            count = 3;
            Swal.fire({
                title: "<font size = \"50px\" color = \"Brown\"><strong>L <u>Loooser</u></strong></font>",
                icon: "Error",
                html: `
                    Try again 
                    <b>LOOSER</b>
                `,
                showCloseButton: true,
                focusConfirm: false,
                confirmButtonText: `
                    Accept the defeat
                `,
            });

        }
    }
}