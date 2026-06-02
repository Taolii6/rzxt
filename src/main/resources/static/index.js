//此为新的日志学习系统主页面的js层


//退出登录
const logout = document.getElementById('logout')
logout.addEventListener("click",()=>{
	sessionStorage.clear()
	window.location.href="login.html"
})
//为管理员增加返回按钮
const tit = document.getElementById('tit')
if(sessionStorage.getItem("role")==="admin"){
	
	const back=document.createElement("button")
	back.textContent='返回管理界面'
	tit.appendChild(back)
	back.addEventListener("click",()=>{
		window.location.href="admin.html"
		
	})
}

//显示日志
const URL="http://localhost:8080"
fetch(`${URL}/logs`)
.then(res=>res.json())
.then(data=>{
	
	const list = document.getElementById("list")
	list.innerHTML=""
	
	data.forEach(item =>{
		//显示日志
		const li=document.createElement("li")
		li.textContent= item.content
		//删除日志
		const debu=document.createElement('button')
		debu.textContent="删除日志"
		//修改日志
		const upbut=document.createElement("button")
		upbut.textContent="修改日志"
		
		debu.addEventListener('click',()=>{
			fetch(`/logs/${item.id}`,{method:"DELETE"})
			.then(res=>res.text())
			.then(data=>{
				if(data==="success"){
					/*li.remove()*/
					alert("删除成功")
					location.reload()
				}
				else{
					alert("Error")
				    }
			    })	
		})
		upbut.addEventListener("click",()=>{
			let upme = prompt("请输入修改后的日志：")
			check=(upme)=>{
				if(upme!==null&& upme!==""){
					return true
				}
				else{
					alert("不能输入为空")
					return false
				}
			}
			if(check(upme)){
				fetch(`/logs/${item.id}`,{
					method:"put",
					headers:{
						"Content-type":"application/json"
					},
					body:JSON.stringify({content:upme})
				})
				.then(()=>{location.reload()})
			}
		})
		li.appendChild(upbut)
		li.appendChild(debu)
		list.appendChild(li)
		
	})
	//下面是输入日志系统
	const pobut=document.getElementById("pobut")
	
	
	pobut.addEventListener("click",()=>{
		const inlog=document.getElementById("inlog").value
		
		fetch("/logs",{
			method:"POST",
			headers:{"content-type":"application/json"},
			body:JSON.stringify({content:inlog})
		})
		.then(()=>
			location.reload()					
			)
	})
	
	
})

