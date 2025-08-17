function find() {
	event.preventDefault(); 

	let dob = document.getElementById("dob").value;
	let msg = document.getElementById("msg");

	if (!dob) {
		alert("Please Enter your Birthday")
		msg.innerHTML="";
		num.focus();
		return;
	}

	if (dob.length > 11) {
		alert("Please Enter your Birthday in YYYY-MM-DD Format")
		msg.innerHTML="";
		num.focus();
		return;
	}

	let [year, month, day] = dob.split("-").map(Number);
	if (month < 1 || month > 12) {
		alert("Invalid month. Please enter between 01 and 12.")
		msg.innerHTML="";
		num.focus();
		return;
	}


	let daysInMonth = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
	if (day < 1 || day > daysInMonth[month - 1]) {
		alert("Invalid day for that month.")
		msg.innerHTML="";
		num.focus();
		return;	}

	let today = new Date();
	let bday = new Date(year, month - 1, day);

	if (bday > today) {
		alert("Entered DOB can't be in future")
		msg.innerHTML="";
		num.focus();
		return;	}

	bday.setFullYear(today.getFullYear());

	if (bday < today) {
		bday.setFullYear(today.getFullYear() + 1);
	}

	let daysLeft = 0;
	let tempDate = new Date(today);

	while (tempDate < bday) {
		tempDate.setDate(tempDate.getDate() + 1);
		daysLeft++;
	}

	msg.innerHTML = daysLeft + " Days";
}