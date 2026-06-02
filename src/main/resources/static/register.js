let inpun=document.getElementById("inun")
let inpass=document.getElementById("inpass")
const register=document.getElementById("register")
const URL="http://localhost:8080"
register.addEventListener("click",()=>{
	
	inpun=inpun.value
	
	inpass=inpass.value
	fetch("/logs/register",
		{
			method:"POST",
			headers:{"content-type":"application/json"},
			body:JSON.stringify({
				username:inpun,
				password:inpass
			})
		}
	)
	.then(res=>res.text())
	.then(data=>{
		
		if (data==="fine"){
			alert("注册成功")
			window.location.href="login.html"
		}
		else
		{
			alert("注册失败")
		}
		
	})
	
	
	
	
})