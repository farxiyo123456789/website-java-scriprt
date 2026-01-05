// ================= PAGE STYLE =================
document.body.style.margin = "0";
document.body.style.fontFamily = "Arial, sans-serif";
document.body.style.background = "#f2f2f2";

// ================= HEADER =================
const header = document.createElement("header");
Object.assign(header.style, {
  background: "rgba(148, 141, 223, 1)",
  color: "white",
  padding: "15px 20px",
  fontSize: "22px",
  textAlign: "center",
  position: "fixed",
  top: "0",
  width: "100%",
  zIndex: "999"
});
document.body.appendChild(header);

// Header Title
const title = document.createElement("div");
title.textContent = "Welcome everyone to my website page";
Object.assign(title.style, { marginBottom: "10px" });
header.appendChild(title);

// ================= HEADER NAVIGATION =================
const nav = document.createElement("nav");
Object.assign(nav.style, {
  display: "flex",
  justifyContent: "center",
  gap: "25px",
  flexWrap: "wrap"
});
header.appendChild(nav);

// ================= SIDEBAR BUTTON =================
const sidebarBtn = document.createElement("button");
sidebarBtn.textContent = "☰";
Object.assign(sidebarBtn.style, {
  position: "fixed",
  top: "20px",
  left: "20px",
  fontSize: "26px",
  background: "rgba(148, 141, 223, 1)",
  color: "white",
  border: "none",
  padding: "10px 15px",
  cursor: "pointer",
  borderRadius: "5px",
  zIndex: "1001"
});
document.body.appendChild(sidebarBtn);

// ================= SIDEBAR =================
const sidebar = document.createElement("div");
Object.assign(sidebar.style, {
  position: "fixed",
  top: "0",
  left: "-260px",
  width: "260px",
  height: "100%",
  background: "#0f172a",
  paddingTop: "80px",
  transition: "0.3s",
  zIndex: "1000",
  display: "flex",
  flexDirection: "column",
  gap: "10px",
  overflowY: "auto"
});
document.body.appendChild(sidebar);

// Sidebar Menu Title
const menuTitle = document.createElement("h2");
menuTitle.textContent = "MENU";
Object.assign(menuTitle.style, {
  color: "white",
  textAlign: "center",
  marginBottom: "30px",
  letterSpacing: "2px"
});
sidebar.appendChild(menuTitle);

// ================= MAIN =================
const main = document.createElement("div");
Object.assign(main.style, {
  marginTop: "140px",
  padding: "20px",
  minHeight: "calc(100vh - 160px)"
});
document.body.appendChild(main);

// ================= FOOTER =================
const footer = document.createElement("footer");
Object.assign(footer.style, {
  background: "rgba(148, 141, 223, 1)",
  color: "white",
  textAlign: "center",
  padding: "15px",
  position: "fixed",
  bottom: "0",
  width: "100%",
  fontSize: "14px"
});
footer.innerHTML = "© 2025 Farxiyo Mohamud Hilowle |";
document.body.appendChild(footer);

// ================= CLEAR MAIN FUNCTION =================
function clearMain() {
  main.innerHTML = "";
}

// ================= CREATE MENU LINKS FUNCTION =================
function createMenuLinks(container) {
  const menus = ["Home", "Service", "Contact", "About Me"];
  menus.forEach(menu => {
    const link = document.createElement("a");
    link.textContent = menu;
    link.href = "#";
    Object.assign(link.style, {
      color: "white",
      fontSize: "16px",
      textDecoration: "none",
      padding: "12px 20px",
      display: "block",
      cursor: "pointer",
      borderLeft: container === sidebar ? "4px solid transparent" : "none",
      transition: "0.3s"
    });

    link.onmouseover = () => {
      if(container === sidebar) {
        link.style.background = "#1e293b";
        link.style.borderLeft = "4px solid #38bdf8";
      } else {
        link.style.background = "#1e293b";
      }
    };
    link.onmouseout = () => {
      if(container === sidebar) {
        link.style.background = "transparent";
        link.style.borderLeft = "4px solid transparent";
      } else {
        link.style.background = "transparent";
      }
    };

    link.onclick = () => {
      displayContent(menu);
      // Close sidebar if open
      sidebar.style.left="-260px";
      sidebarOpen=false;
      sidebarBtn.textContent="☰";
    };

    container.appendChild(link);
  });
}

// Create links in both sidebar and header
createMenuLinks(nav);
createMenuLinks(sidebar);

// ================= TOGGLE SIDEBAR =================
let sidebarOpen=false;
sidebarBtn.onclick=()=>{
  if(!sidebarOpen){
    sidebar.style.left="0";
    sidebarBtn.textContent="✕";
    sidebarOpen=true;
  } else{
    sidebar.style.left="-260px";
    sidebarBtn.textContent="☰";
    sidebarOpen=false;
  }
};

// ================= DISPLAY CONTENT FUNCTION =================
function displayContent(menu){
  clearMain();
  if (menu === "Home") {
    main.innerHTML = `<div style="background:white;padding:25px;border-radius:15px;box-shadow:0 4px 15px rgba(0,0,0,0.2);max-width:700px;margin:auto;text-align:center">
      <h2>Welcome to My Website</h2>
      <p>Kusoo dhawoow website-kayga. Halkan waxaad ka heli doontaa macluumaad iyo casharro JavaScript.</p>
    </div>`;
  }

  if (menu === "Service") {
    const h2 = document.createElement("h2");
    h2.textContent = "My Chapters";

    const ul = document.createElement("ul");
    ul.style.listStyle = "none";
    ul.style.padding = "0";

    const exampleDiv = document.createElement("div");
    exampleDiv.style.marginTop = "15px";

    const chapters = ["Chapter 7", "Chapter 8", "Chapter 9"];
    chapters.forEach(ch => {
      const li = document.createElement("li");
      li.textContent = ch;
      li.style.cursor = "pointer";
      li.style.color = "blue";
      li.style.margin = "8px 0";

      li.onclick = () => {
        exampleDiv.innerHTML = `<h3>${ch}</h3>`;

        function createDropdown(options, handler) {
          const select = document.createElement("select");
          select.style.padding = "8px";
          options.forEach((opt, i) => {
            const op = document.createElement("option");
            op.value = i + 1;
            op.textContent = opt;
            select.appendChild(op);
          });
          const output = document.createElement("div");
          output.style.marginTop = "15px";
          output.style.padding = "10px";
          output.style.background = "#f2f2f2";
          handler(select.value, output);
          select.onchange = () => handler(select.value, output);
          exampleDiv.append(select, output);
        }

        // Chapter 7
        if (ch === "Chapter 7") {
          createDropdown(
            ["Example 1", "Example 2", "Example 3", "Example 4", "Example 5"],
            (v, out) => {
              out.innerHTML = "";
              if(v==="1") out.textContent = JSON.stringify({name:"Ali", age:25}, null, 2);
              if(v==="2") { function Student(n,a){this.name=n; this.age=a;} out.textContent = JSON.stringify(new Student("Ali",20), null,2);}
              if(v==="3") out.textContent = "Name: Ali\nAge: 20";
              if(v==="4") { let o={name:"Ali"}; o.city="Mogadishu"; out.textContent = JSON.stringify(o,null,2);}
              if(v==="5") out.textContent = JSON.stringify({name:"Ali"});
            }
          );
        }

        // Chapter 8
        if (ch === "Chapter 8") {
          createDropdown(
            ["Example 1","Example 2","Example 3"],
            (v,out)=>{
              out.innerHTML="";
              if(v==="1"){ const p=document.createElement("p"); p.textContent="Original Text"; const b=document.createElement("button"); b.textContent="Change"; b.onclick=()=>p.textContent="Text Changed!"; out.append(p,b);}
              if(v==="2"){ const p=document.createElement("p"); p.textContent="Style Example"; p.style.color="black"; const b=document.createElement("button"); b.textContent="Change Style"; b.onclick=()=>p.style.color="red"; out.append(p,b);}
              if(v==="3"){ const input=document.createElement("input"); input.placeholder="Type something..."; const msg=document.createElement("p"); input.oninput=()=>msg.textContent=input.value; out.append(input,msg);}
            }
          );
        }

        // Chapter 9
        if (ch==="Chapter 9"){
          createDropdown(
            ["Example 1","Example 2","Example 3"],
            (v,out)=>{
              out.innerHTML="";
              if(v==="1"){ const b=document.createElement("button"); b.textContent="Click me"; b.onclick=()=>alert("Clicked!"); out.appendChild(b);}
              if(v==="2"){ const box=document.createElement("div"); box.textContent="Hover me"; Object.assign(box.style,{width:"100px", height:"100px", background:"blue", color:"white", display:"flex", alignItems:"center", justifyContent:"center"}); box.onmouseover=()=>box.style.background="green"; box.onmouseout=()=>box.style.background="blue"; out.appendChild(box);}
              if(v==="3"){ const input=document.createElement("input"); input.placeholder="Type..."; const msg=document.createElement("p"); input.oninput=()=>msg.textContent=input.value; out.append(input,msg);}
            }
          );
        }
      };

      ul.appendChild(li);
    });

    main.append(h2, ul, exampleDiv);
  }

  if(menu==="Contact"){
    main.innerHTML=`<h2>Contact Me</h2>
      <form style="max-width:500px;background:white;padding:20px;border-radius:10px">
        <input type="text" placeholder="Your Name" style="width:100%;padding:10px;margin:8px 0" required>
        <input type="email" placeholder="Your Email" style="width:100%;padding:10px;margin:8px 0" required>
        <input type="email" placeholder="Recipient Email" style="width:100%;padding:10px;margin:8px 0" required>
        <button type="submit" style="background:#1E90FF;color:white;border:none;padding:10px 20px;cursor:pointer;border-radius:5px">Send</button>
      </form>`;
  }

  if(menu==="About Me"){
    main.innerHTML=`<div style="background:white;padding:20px;border-radius:10px;max-width:600px;margin:auto;text-align:center">
      <img src="mi.jpg" style="width:150px;border-radius:50%;display:block;margin:auto">
      <h2>Farxiyo Mohamud Hilowle</h2>
      <p><b>ID:</b> CS1500938<br>
      <b>University:</b> Jazeera University<br>
      <b>Class:</b> Computer Science</p>
      <h3>My Skills</h3>
      <ul>
        <li>HTML</li>
        <li>CSS</li>
        <li>JavaScript</li>
        <li>Graphic Design</li>
      </ul>
      <p><srong>website:</strong><a href="https://www.rainbowcakesgeelong.com.au" target=""_blank">Rainbow cakes</a></p>
    </div>`;
  }
}

// ================= SHOW HOME ON LOAD =================
window.onload = () => {
  displayContent("Home");
};

