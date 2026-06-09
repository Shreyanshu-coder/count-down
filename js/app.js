const enddate = "June 09 2029 02:37:00 PM";

document.querySelector("#enddate").innerText = enddate;

function clock() {
    const end = new Date(enddate);
    const now = new Date();
    // console.log(end);
    // console.log(now);
    const diff = (end - now) / 1000;//diff in seconds
    // console.log(diff);
    if (diff <= 0) {
        clearInterval(timer);

        document.querySelector(".title").innerText =
            "🚀 We Have Launched!";
        document.querySelectorAll("input")[0].value = 0;
        document.querySelectorAll("input")[1].value = 0;
        document.querySelectorAll("input")[2].value = 0;
        document.querySelectorAll("input")[3].value = 0;


        return;
    }
    else {
        //converts into days
        document.querySelectorAll("input")[0].value = String(Math.floor(diff / 3600 / 24)).padStart(2,"0");
        //converts into hours
        document.querySelectorAll("input")[1].value = String(Math.floor(diff / 3600) % 24).padStart(2,"0");
        //converts into minutes
        document.querySelectorAll("input")[2].value = String(Math.floor(diff / 60) % 60).padStart(2,"0");
        //converts into seconds
        document.querySelectorAll("input")[3].value = String(Math.floor(diff) % 60).padStart(2,"0");
    }
}
// setInterval(clock,1000);
// or
  clock();
const timer = setInterval(() => {
    clock();
}, 1000);


//after alert click on ok
// alert("The countdown has ended! Its time to launch!");
