let sz=""
for (const elem of szokasTomb) {
    sz+=`
        <div class="text-center m-3 p-3 border border-dark border-2">
            <p class="nagyobb">${elem.szokasNev}</p>
            <p><img src="kepek/${elem.szokasKep}"></p>
            <p>${elem.etelKeszites}</p>            
        </div>
    `
}
document.getElementById("szokasBox").innerHTML=sz