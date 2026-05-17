const simpan = $("#btnSimpan")
const card = $("#card")

const inputNama = $("#inputNama")
const inputEmail = $("#inputEmail")
const inputNim = $("#inputNim")

simpan.click(function() {
	const nama = $("<p></p>")
	const email = $("<p></p>")
	const nim = $("<p></p>")

	nama.addClass("classNama")
	email.addClass("classEmail")
	nim.addClass("classNim")
	
	nama.html(inputNama.val())
	email.html(inputEmail.val())
	nim.html(inputNim.val())

	card.append(nama)
	card.append(email)
	card.append(nim)
})

