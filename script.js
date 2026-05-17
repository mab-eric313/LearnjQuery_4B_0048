const simpan = document.getElementById("btnSimpan")
const card = document.getElementById("card")

const inputNama = document.getElementById("inputNama")
const inputEmail = document.getElementById("inputEmail")
const inputNim = document.getElementById("inputNim")

simpan.addEventListener("click", function() {
	let nama = document.createElement("p")
	let email = document.createElement("p")
	let nim = document.createElement("p")

	nama.className = "classNama"
	email.className = "classEmail"
	nim.className = "classNim"

	nama.innerHTML = inputNama.value
	email.innerHTML = inputEmail.value
	nim.innerHTML = inputNim.value

	card.appendChild(nama)
	card.appendChild(email)
	card.appendChild(nim)

	console.log(nama.innerHTML)
	console.log(email.innerHTML)
	console.log(nim.innerHTML)
})
