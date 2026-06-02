//此为新的管理员系统主页面的js层
const falll=document.getElementById("falll")
const fallu=document.getElementById("fallu")

//退出登录
const logout = document.getElementById('logout')
logout.addEventListener("click",()=>{
	localStorage.clear()
	window.location.href="login.html"
})
//显示所有日志
falll.addEventListener('click',()=>{
	const URL="http://localhost:8080"
	fetch(`${URL}/logs/getalllogs`)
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
			
			debu.addEventListener('click',()=>{
			fetch(`/logs/${item.id}`,{method:"DELETE"})
			.then(res=>res.text())
			.then(data=>{
				if(data==="success"){
					li.remove()
					alert("删除成功")
					/*location.reload()*/
				}
				else{
					alert("Error")
				    }
			    })	
			}
			)
			li.appendChild(debu)
			list.appendChild(li)
			
		})	
	})
})

//显示所有用户
fallu.addEventListener('click',()=>{
	const URL="http://localhost:8080"
	fetch(`${URL}/logs/admin`)
	.then(res=>res.json())
	.then(data=>{
		
		const ulist = document.getElementById("list")
		ulist.innerHTML=""
		
		data.forEach(item =>{
			//显示用户	
			const li=document.createElement("li")
			li.textContent= item.username
			//删除用户
			const debu2=document.createElement('button')
			debu2.textContent="删除该用户"
			
			debu2.addEventListener('click',()=>{
			fetch(`/logs/admin/${item.id}`,{method:"DELETE"})
			.then(res=>res.text())
			.then(data=>{
				if(data==="success"){
					li.remove()
					alert("删除成功")
					/*location.reload()*/
				}
				else{
					alert("Error")
				    }
			    })	
			}
			)
			li.appendChild(debu2)
			ulist.appendChild(li)
			
		})	
	})
})
const inlog=document.getElementById("inlog")
inlog.addEventListener("click",()=>{
	window.location.href="index.html"
})