//这里是新的登录页js层
let URL='http://localhost.8080'
let name=document.getElementById('inusna')
let pass=document.getElementById("inpass")
const login=document.getElementById("login")
const register=document.getElementById("register")

login.addEventListener('click',()=>{
	name=name.value
	pass=pass.value
	
	fetch("/logs/login",
		{method:"POST",
		headers:{"Content-Type":"application/json"},
		body:JSON.stringify({
			username:name,
			password:pass}
		)
		}
	)
	.then(res=>res.json())
	.then(data=>{
		/*alert(data.role)*/
		if (data.status==="success"){
			sessionStorage.setItem('isLoggedIn',"true")
			alert("登陆成功")
			if(data.role==="user"){
			sessionStorage.setItem("role",'user')
			window.location.href="index.html"
			}
			else if(data.role==="admin"){
			window.location.href="admin.html"
			sessionStorage.setItem('role','admin')
		    }
	}
		else {
			alert("登录有误")
			location.reload()
		}
		
	})
})
//跳转到注册页
register.addEventListener("click",()=>{
	window.location.href='register.html'
})