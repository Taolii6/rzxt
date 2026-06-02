//这里是新的日志控制系统
package com.example.demo;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;

import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import jakarta.servlet.http.HttpSession;

@RestController
@RequestMapping("/logs")


public class rzxtController {
	@Autowired//自动装配Dependency Injection
	private LogRepository repo;
	@Autowired
	private userepo userepo;
	
	//登录页
	@PostMapping("/login")
	public Map<String,String> login(@RequestBody Map<String,String> body,
			HttpSession session){
		Map<String,String> result=new HashMap<>(); 
		
		String username=body.get("username");
		String password=body.get("password");
		User user=userepo.findByUsername(username);

		if (user.getPassword().equals(password)) 
		{
			session.setAttribute("user", user);
			result.put("status","success");
			result.put("role",user.getRole());
			
			return result;}
		else
		{	
			result.put("status","fail");
			return result;}
		
	}
	//注册页
	@PostMapping("/register")
	public String register(@RequestBody User user) {
		
		
		User check=userepo.findByUsername(user.getUsername());
		if (check!= null) {
			return "fail";
		}
		else {
			user.setRole("user");
			userepo.save(user);
			return "fine";
		}
	}
	
	
	
	//查询该用户的日志//因为返回很多数据所以用logs<Log>
	@GetMapping
	public List<Log> getLogs(HttpSession session){
		User user=(User) session.getAttribute("user");
		return  repo.findByUserId(user.getId());
	}
	//删除指定的日志
	@DeleteMapping("/{id}")
	public String detelogs(@PathVariable("id")int id)//路径中提取id的值
	{
		repo.deleteById(id);
		
		return "success";
	}
	//修改
	@PutMapping("/{id}")
	public void update(@PathVariable("id") int id, @RequestBody Log log,
			HttpSession session ) {
		User user= (User) session.getAttribute("user");
		log.setUser_id(user.getId());
		log.setId(id);
		repo.save(log);
	}
	//上传日志
	@PostMapping
	public void postlogs(@RequestBody Log log,HttpSession session){
		User user=(User) session.getAttribute("user");
		log.setUser_id(user.getId());
		repo.save(log);
	}

//管理员操作层//
	//查询所有用户
	@GetMapping("/admin")
	public List<User> getUsers(){
		return userepo.findAll();
	}
	//删除指定日志
	@DeleteMapping("/admin/{id}")
	//@PathVariable对应
	//http://localhost:8080/101这种连接的获取参数
	public String deteusers(@PathVariable("id") int id) {
		userepo.deleteById(id);
		return "success";
	}
	@GetMapping("/getalllogs")
	public List<Log> getalllogs(){
		return repo.findAll();
	}
	
	
	
}
