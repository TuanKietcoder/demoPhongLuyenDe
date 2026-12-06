(() => {

    const app=document.querySelector("#app");
    if(!app)return;
    const activation=window.netActivation;
    const grantGroups={G01:0,G02:1,G05:4,G07:6};
    const unlockedGroups=()=>new Set([0,1,...activation.grantedIds("practice-pack").map(id=>grantGroups[id]).filter(Number.isInteger)]);
    const tests=[
        ["Đề luyện tổng hợp 01","Tổng hợp","Python, mạng máy tính, cơ sở dữ liệu"],
        ["Đề luyện tổng hợp 02","Tổng hợp","Thuật toán, dữ liệu, an toàn thông tin"],
        ["Chuyên đề Python","Chuyên đề","Điều kiện, vòng lặp và danh sách"],
        ["Chuyên đề Mạng máy tính","Chuyên đề","Giao thức, địa chỉ và bảo mật"],
        ["Chuyên đề Cơ sở dữ liệu","Chuyên đề","Truy vấn và mô hình dữ liệu"]
    ];
    tests.push(
        ["Đề thi thử số 01","Thi thử","Bài luyện có giới hạn thời gian"],
        ["Đề thi thử số 02","Thi thử","Bài luyện tổng hợp theo thời gian"],
        ["Chuyên đề An toàn thông tin","Chuyên đề","Bảo vệ dữ liệu và tài khoản"],
        ["Chuyên đề Thuật toán","Chuyên đề","Tìm kiếm, sắp xếp và đọc mã"]
    );
    const packages = [
        {title:"Gói luyện tổng hợp",description:"Ôn lại nhiều chủ đề Tin học trong một đề.",icon:"ClipboardList",ids:[0,1]},
        {title:"Gói luyện theo chuyên đề",description:"Luyện riêng Python, mạng máy tính hoặc cơ sở dữ liệu.",icon:"BookOpen",ids:[2,3,4,7,8]},
        {title:"Gói thi thử",description:"Làm đề trọn vẹn có đồng hồ đếm ngược.",icon:"Timer",ids:[5,6]}
    ];
    const groupFor=id=>packages.findIndex(item=>item.ids.includes(id));
    const q=(text,options,correct,explanation,topic="Python")=>({text,options,correct,explanation,topic});
    const theory=[
        q("Kiểu dữ liệu nào phù hợp để lưu một danh sách có thể thay đổi?",["tuple","list","str","bool"],1,"Danh sách (list) có thể thêm, xóa và thay đổi phần tử."),
        q("Giao thức nào phân giải tên miền thành địa chỉ IP?",["HTTP","FTP","DNS","SMTP"],2,"DNS phân giải tên miền thành các bản ghi như địa chỉ IP.","Mạng máy tính"),
        q("Khóa chính của bảng dùng để làm gì?",["Sắp xếp mọi dòng","Định danh duy nhất mỗi dòng","Mã hóa giá trị","Sao chép mỗi bản ghi"],1,"Khóa chính định danh duy nhất từng bản ghi.","Cơ sở dữ liệu"),
        q("Quy tắc nào giúp tăng an toàn tài khoản?",["Dùng chung mật khẩu","Gửi mật khẩu vào nhóm","Tắt cập nhật","Bật xác thực hai bước"],3,"Xác thực hai bước thêm một lớp kiểm tra khi đăng nhập.","An toàn thông tin"),
        q("Toán tử nào kiểm tra hai giá trị có bằng nhau?",["=","!=","==","//"],2,"== so sánh giá trị. Dấu = dùng để gán."),
        q("Tìm kiếm nhị phân yêu cầu dữ liệu có đặc điểm nào?",["Đã được sắp xếp","Toàn số chẵn","Không có khóa","Luôn có 10 phần tử"],0,"Thuật toán dựa vào thứ tự dữ liệu để bỏ qua một nửa phạm vi ở mỗi bước.","Thuật toán"),
        q("Lệnh SQL nào đọc dữ liệu từ bảng?",["UPDATE","INSERT","DELETE","SELECT"],3,"SELECT đọc dữ liệu và không thay đổi bản ghi.","Cơ sở dữ liệu"),
        q("Thiết bị nào chuyển tiếp gói tin giữa các mạng?",["Bàn phím","Máy in","Bộ định tuyến","Màn hình"],2,"Bộ định tuyến chọn đường truyền giữa các mạng.","Mạng máy tính"),
        q("Giá trị của len([3, 5, 7]) là bao nhiêu?",["2","3","5","7"],1,"Danh sách có ba phần tử."),
        q("Phần mở rộng tệp mã nguồn Python là gì?",[".css",".jpg",".py",".sql"],2,"Mã nguồn Python thường có phần mở rộng .py."),
        q("Biểu thức 9 % 4 trả về giá trị nào?",["0","1","2","4"],1,"Chia 9 cho 4 được thương 2 và dư 1."),
        q("Sau khi chạy đoạn chương trình Python sau, màn hình in ra giá trị nào?",["4","8","12","20"],2,"Hai số chia hết cho 4 là 4 và 8. Chương trình cộng chúng rồi in ra 12.")
    ];
    theory[11].code=[
        `numbers = [<span class="num">2</span>, <span class="num">4</span>, <span class="num">6</span>, <span class="num">8</span>]`,
        `total = <span class="num">0</span>`, `<span class="kw">for</span> number <span class="kw">in</span> numbers:`,
        `    <span class="kw">if</span> number % <span class="num">4</span> == <span class="num">0</span>:`,
        `        total += number`, `<span class="func">print</span>(total)`
    ].join("\n");
    for(let n=13;n<=40;n++){
        const a=10+n,b=2+n%7,r=a%b;
        theory.push(q(`Kết quả biểu thức ${a} % ${b} trong Python là bao nhiêu?`,[r+1,r+2,r,r+3],2,`Toán tử % lấy phần dư. Ở đây số dư là ${r}.`));
    }
    function question(n){
        if(n<=40)return theory[n-1];
        const first=n===41,count=n-38;
        return {text:first?"Một trường lưu thông tin học sinh trong bảng HOC_SINH. Hãy đánh giá từng nhận định sau.":`Danh sách scores chứa ${count} điểm và được đánh chỉ số theo Python.`,
            statements:first?["Cột mã học sinh có thể làm khóa chính nếu mỗi mã là duy nhất.","Hai bản ghi có thể dùng cùng giá trị khóa chính.","Câu lệnh SELECT có thể dùng để đọc dữ liệu từ bảng.","Khóa chính bắt buộc phải là họ và tên."]:
                [`len(scores) bằng ${count}.`,"Chỉ số phần tử đầu tiên là 1.","Có thể dùng scores[-1] để đọc phần tử cuối.",`Chỉ số phần tử cuối là ${count}.`],
            correct:[true,false,true,false],explanation:first?"Khóa chính cần duy nhất cho mỗi bản ghi. SELECT dùng để đọc dữ liệu.":"Python bắt đầu đánh chỉ số từ 0 và cho phép dùng chỉ số âm.",topic:first?"Cơ sở dữ liệu":"Python"};
    }
    const numbers=Array.from({length:50},(_,i)=>i+1);
    const clock=v=>[Math.floor(v/60),v%60].map(x=>String(x).padStart(2,"0")).join(":");
    function seed(){
        const answers={};
        for(let n=1;n<=47;n++){
            const key=question(n).correct;
            answers[n]=Array.isArray(key)?[...key]:[2,3,4,6,7,8,10,15,17,22].includes(n)?(key+3)%4:key;
        }
        answers[12]=1;
        answers[18]=1;
        answers[26]=0;
        return {answers,id:0,elapsed:3888,date:"05/12/2026 · 08:42"};
    }
    function fresh(){
        return {view:"packages",group:0,historyExam:null,packQuery:"",unlocked:unlockedGroups(),unlockId:null,unlockError:"",unlockValue:"",unlockedByCode:null,compact:false,mobile:false,tab:"tests",query:"",sort:"default",status:"all",
            selected:0,active:null,n:12,answers:{1:1,2:2,3:1,4:3,5:2,6:0,7:3,8:2,9:1,10:2,11:1,12:1},
            marked:new Set([6,12]),seconds:2792,running:false,modal:"",palette:"all",result:seed(),recent:[seed(),{...seed(),id:3,date:"04/12/2026 · 20:15"}],toast:"",mobilePalette:false};
    }
    let s=fresh();
    let toastTimer;
    const icon=name=>window.netIcons[name]||"";
    const esc=v=>String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);
    const tag=(text,color="")=>`<span class="tag ${color}">${text}</span>`;
    const btn=(text,action="",style="",glyph="",value="",attrs="")=>`<button type="button" class="btn ${style}"${action?` data-action="${action}"`:""}${value!==""?` data-value="${value}"`:""} ${attrs}>${glyph?icon(glyph):""}${text}</button>`;
    const statusTag=v=>tag(v,v==="Đang làm"?"amber":v==="Đã làm"?"green":"");
    const answered=(a,n)=>Array.isArray(a[n])?a[n].filter(x=>typeof x==="boolean").length===4:Number.isInteger(a[n]);
    const count=a=>numbers.filter(n=>answered(a,n)).length;
    function verdict(a,n){
        if(!answered(a,n))return "blank";
        const key=question(n).correct;
        return (Array.isArray(key)?key.every((v,i)=>v===a[n][i]):key===a[n])?"right":"wrong";
    }
    function grade(a){
        const right=numbers.filter(n=>verdict(a,n)==="right").length, done=count(a);
        return {right,wrong:done-right,blank:50-done,score:(right/5).toFixed(2).replace(".",",")};
    }
    function shell(content){
        if(s.view==="exam")return `<div class="focus-shell" data-mode="lam-bai"><main class="surface">${content}</main></div>`;
        const menu=[["House","Trang chủ"],["BookOpen","Khóa học"],["CalendarDays","Thời khóa biểu"],["AudioLines","Phòng luyện đề"],["CircleUserRound","Hồ sơ cá nhân"],["KeyRound","Mã kích hoạt"],["LogOut","Đăng xuất"]];
        const compact=s.compact&&!s.mobile;
        const logo=(kind="logo.png")=>`<div class="brand"><img src="assets/${kind}" alt="NET Study"></div>`;
        const navigation=menu.map(([g,label],index)=>{
            const inner=icon(g)+(compact?"":`<span>${label}</span>`);
            if(index===3||index===5){
                const active=index===5?s.view==="activation":s.view!=="activation";
                return `<button class="rail-item ${active?"active":""}" data-action="${index===5?"activation":"packages"}"
                    ${active?'aria-current="page"':""} aria-label="${label}">${inner}</button>`;
            }
            return `<div class="rail-item" title="${label}">${inner}</div>`;
        }).join("");
        return `<div class="shell ${s.compact?"compact":""} ${s.mobile?"mobile-open":""}"><aside class="rail">${logo(compact?"logo-icon-transparent.png":"logo.png")}
            <nav class="rail-nav" aria-label="Điều hướng">${navigation}</nav><button class="collapse" data-action="sidebar" aria-label="Mở hoặc thu gọn sidebar">${icon("PanelLeft")}${compact?"":"<span>Thu gọn</span>"}</button></aside>
            <main class="surface"><div class="mobile-brand">${logo()}${btn("","sidebar","icon-only","Menu","","aria-label=\"Mở điều hướng\"")}</div><div class="study-stage">${s.view==="activation"?"":studentNav()}${content}</div></main></div>`;
    }


    tests.push(
        ["Đề luyện cuối tuần 01","Tổng hợp","Câu hỏi đọc hiểu đoạn mã"],
        ["Đề luyện nâng cao 01","Chuyên đề","Thuật toán và truy vấn dữ liệu"],
        ["Đề luyện tháng trước 01","Thi thử","Ôn tổng hợp và đo thời gian làm"],
        ["Đề đọc code 01","Chuyên đề","Đọc và phân tích kết quả đoạn mã Python, SQL"]
    );
    packages.push(
        {title:"Gói ôn cuối tuần",description:"Luyện đọc code và củng cố kiến thức trong tuần.",ids:[9]},
        {title:"Gói luyện nâng cao",description:"Rèn kỹ năng phân tích thuật toán và dữ liệu.",ids:[10]},
        {title:"Gói luyện tháng trước",description:"Đợt luyện tổng hợp đã hết thời hạn.",ids:[11]},
        {title:"Gói luyện đọc code",description:"Đọc và phân tích các đoạn mã Python và SQL.",ids:[12]}
    );
    const dateAt=offset=>{
        const date=new Date();
        return new Date(date.getFullYear(),date.getMonth(),date.getDate()+offset);
    };
    const today=dateAt(0);
    const showDate=date=>new Intl.DateTimeFormat("vi-VN",{day:"2-digit",month:"2-digit",year:"numeric"}).format(date);
    const packageMeta=[
        {opens:dateAt(-35),expires:dateAt(175)},
        {opens:dateAt(-30),expires:dateAt(175)},
        {opens:dateAt(-14),free:true},
        {opens:dateAt(12),expires:dateAt(80)},
        {opens:dateAt(-5),expires:dateAt(145)},
        {opens:dateAt(-90),expires:dateAt(-4)},
        {opens:dateAt(-5),expires:dateAt(145)}
    ];
    const stateText={soon:"Sắp mở khóa",locked:"Chưa mở khóa",open:"Đang mở",closed:"Đã đóng",free:"Miễn phí"};
    function packState(id){
        const meta=packageMeta[id];
        if(meta.expires&&meta.expires<today)return "closed";
        if(meta.opens>today)return "soon";
        if(meta.free)return "free";
        return s.unlocked.has(id)?"open":"locked";
    }
    function packageAction(id,state){
        if(state==="open"||state==="free")return btn("Xem đề","package","small primary","ChevronRight",id,`aria-label="Xem đề: ${packages[id].title}"`);
        if(state==="locked")return btn("Nhập mã kích hoạt","activate-pack","small outline","KeyRound",id);
        return btn(state==="soon"?"Chờ mở khóa":"Hết thời hạn","","small","","","disabled");
    }
    function packCards(){
        const q=s.packQuery.trim().toLocaleLowerCase("vi");
        const items=packages.map((pack,id)=>({pack,id})).filter(({pack})=>(pack.title+" "+pack.description).toLocaleLowerCase("vi").includes(q));
        if(!items.length)return `<div class="card empty"><h3>Không tìm thấy gói</h3><p>Thử tên khác hoặc xóa từ khóa.</p>${btn("Xóa từ khóa","clear-package","outline","X")}</div>`;
        return `<ul class="study-grid" aria-label="Các gói luyện đề">${items.map(({pack,id})=>{
            const meta=packageMeta[id],state=packState(id),enabled=state==="open"||state==="free";
            const complete=pack.ids.filter(exam=>s.recent.some(record=>record.id===exam)).length;
            const timeLabel=state==="soon"?"Mở từ":state==="closed"?"Đã đóng ngày":"Thời hạn";
            const timeValue=state==="soon"?showDate(meta.opens):meta.expires?showDate(meta.expires):"Không giới hạn";
            const status=`<span class="package-state ${state}">${stateText[state]}</span>`;
            return `<li><article class="study-card pack-card-v4" data-package-state="${state}">
                <header><div><h2>${pack.title}</h2><p>${pack.description}</p></div></header>
                <dl>${fact("Trạng thái",status)}${fact(timeLabel,timeValue)}${fact("Đề luyện",pack.ids.length+" đề")}</dl>
                <footer>${enabled?`<div class="pack-completion">${complete}/${pack.ids.length} đề đã nộp<div class="progress" aria-hidden="true"><span style="width:${complete/pack.ids.length*100}%"></span></div></div>`:""}
                ${packageAction(id,state)}</footer></article></li>`;
        }).join("")}</ul>`;
    }
    function historyPage(){
        const filtered=s.historyExam!==null;
        const nav=filtered?`<div class="crumb"><button data-action="catalog">← Về danh sách đề</button></div>`:crumb("Lịch sử làm bài");
        return `${nav}${heading("Lịch sử làm bài","Xem điểm, thời gian làm và lời giải của các lượt đã nộp.")}
            ${filtered?`<div class="history-context"><span>Đề đang xem <strong>${tests[s.historyExam][0]}</strong></span></div>`:""}
            <section class="card">${historyList()}</section>`;
    }

    const published=["21/11/2026","24/11/2026","19/11/2026","20/11/2026","21/11/2026","01/12/2026","02/12/2026","22/11/2026","23/11/2026"];
    const fact=(label,value)=>`<div><dt>${label}</dt><dd>${value}</dd></div>`;
    function studentNav(){
        const current=s.view==="history";
        return `<nav class="section-nav" aria-label="Phòng luyện đề"><button class="tab ${current?"":"on"}" data-action="packages" aria-pressed="${!current}">${icon("ClipboardList")}Gói luyện đề</button>
            <button class="tab ${current?"on":""}" data-action="history" aria-pressed="${current}">${icon("History")}Lịch sử làm bài</button></nav>`;
    }
    function packageList(){
        return `${heading("Phòng luyện đề","Chọn gói để xem các đề luyện môn Tin học.")}
            <div class="search-bar"><label class="search">${icon("Search")}<input id="package-search" type="search" placeholder="Tìm tên gói luyện đề" aria-label="Tìm tên gói luyện đề" value="${esc(s.packQuery)}"></label></div>
            <div id="pack-grid">${packCards()}</div>`;
    }
    function activationPage(){
        const target=s.unlockId===null?null:packages[s.unlockId];
        const result=s.unlockedByCode;
        const intro=`<div class="activation-heading"><div class="activation-emblem">${icon("KeyRound")}</div>
            <h1>Mã kích hoạt</h1><p>Nhập mã bạn nhận được để mở nội dung luyện tập.</p></div>`;
        const form=`${target?`<p class="activation-target">${icon("ClipboardList")}<span>Bạn đang mở <strong>${esc(target.title)}</strong></span></p>`:""}
            <h2>Nhập mã của bạn</h2>
            <form id="activation-redeem" class="activation-form">
                <label for="activation-code">Mã kích hoạt</label>
                <input id="activation-code" name="code" class="activation-code" required maxlength="32" autocapitalize="characters"
                    autocomplete="off" spellcheck="false" placeholder="Ví dụ: NET-LUYEN" value="${esc(s.unlockValue)}"
                    aria-invalid="${Boolean(s.unlockError)}" aria-describedby="${s.unlockError?"activation-error":"activation-help"}">
                ${s.unlockError?`<p id="activation-error" class="activation-error" role="alert">${icon("CircleAlert")}${esc(s.unlockError)}</p>`:""}
                <p id="activation-help" class="activation-help">Mỗi mã chỉ cần nhập một lần để mở toàn bộ nội dung đi kèm.</p>
                <button type="submit" class="btn primary activation-submit">${icon("KeyRound")} Kích hoạt</button>
            </form>`;
        if(result&&s.modal!=="activation-success")return `<section class="activation-page" aria-label="Mã kích hoạt">
            ${btn("Quay lại Phòng luyện đề","packages","ghost activation-back","ArrowLeft")}
            ${activationSuccess(result)}
        </section>`;
        return `<section class="activation-page" aria-label="Mã kích hoạt">
            ${btn("Quay lại Phòng luyện đề","packages","ghost activation-back","ArrowLeft")}
            ${intro}
            <div class="activation-grid">
                <section class="activation-card">${form}</section>
                <aside class="activation-aside" aria-label="Hướng dẫn kích hoạt">
                    <h2>Cách dùng mã</h2>
                    <ol><li><span>1</span><div><strong>Lấy mã đã được cấp</strong><p>Dùng mã bạn nhận từ quản trị viên.</p></div></li>
                    <li><span>2</span><div><strong>Nhập và kích hoạt</strong><p>Kiểm tra lại mã trước khi gửi.</p></div></li>
                    <li><span>3</span><div><strong>Vào gói để luyện tập</strong><p>Các gói vừa mở sẽ xuất hiện trong Phòng luyện đề.</p></div></li></ol>
                </aside>
            </div>
        </section>`;
    }
    function activationSuccess({code,rewards},celebrate=false){
        const unit=rewards.every(reward=>reward.kind==="practice-pack")?"gói luyện đề":"nội dung";
        const headingTag=celebrate?"h2":"h1";
        const emblem=`<span class="activation-emblem is-success">${icon("CircleCheck")}</span>`;
        const sparkles='<span class="celebration-spark"></span>'.repeat(8);
        const content=`<header class="activation-success-head">
                ${celebrate?`<div class="celebration-decoration" aria-hidden="true">${sparkles}${emblem}</div>`:emblem}
                <${headingTag} id="activation-success-title" tabindex="-1">Chúc mừng bạn đã mở khóa!</${headingTag}>
                <p id="activation-success-message">Mã <strong>${esc(code)}</strong> đã mở <strong>${rewards.length} ${unit}</strong>. Bạn có thể bắt đầu luyện ngay.</p>
            </header>
            <ul class="activation-rewards" aria-label="Nội dung vừa mở">${rewards.map(reward=>`<li>${icon(reward.kind==="course"?"BookOpen":"ClipboardList")}
                <div><strong>${esc(activation.label(reward))}</strong><span>${activation.kinds[reward.kind].label}</span></div>${icon("Check")}</li>`).join("")}</ul>
            <div class="activation-actions">${btn("Xem các gói đã mở","activated-packs","primary","ArrowRight")}
                ${btn("Nhập mã khác","activation","ghost")}</div>`;
        if(celebrate){
            return `<div class="overlay celebration-overlay"><section class="dialog activation-celebration" role="dialog" aria-modal="true"
                aria-labelledby="activation-success-title" aria-describedby="activation-success-message">
                ${btn("","close","icon-only small ghost celebration-close","X","","aria-label=\"Đóng lời chúc mừng\"")}
                ${content}
            </section></div>`;
        }
        return `<section class="activation-card activation-success" aria-labelledby="activation-success-title">${content}</section>`;
    }
    function activationState(id=null){
        return {view:"activation",mobile:false,modal:"",unlockId:id,unlockError:"",unlockValue:"",unlockedByCode:null};
    }
    const activationHash=()=>location.hash.match(/^#ma-kich-hoat(?:\/([0-9]+))?$/);
    function followActivationHash(){
        const match=activationHash();
        if(match){
            const id=Number(match[1]);
            Object.assign(s,activationState(Number.isInteger(id)&&packages[id]?id:null));
        }else if(s.view==="activation"){
            Object.assign(s,{view:"packages",packQuery:"",modal:""});
        }else return;
        s.unlocked=unlockedGroups();
        render();
        window.scrollTo(0,0);
    }
    function catalog(){
        const pack=packages[s.group];
        return `${crumb("Gói luyện đề")}${heading(pack.title,pack.description,btn("Cách làm bài","help","","CircleHelp"))}
            <div class="search-bar"><label class="search">${icon("Search")}<input id="test-search" type="search" placeholder="Tìm đề trong gói" aria-label="Tìm đề trong gói" value="${esc(s.query)}"></label>
                <select data-control="sort" aria-label="Sắp xếp đề"><option value="default">Mặc định</option><option value="az" ${s.sort==="az"?"selected":""}>Tên A–Z</option></select>
                ${btn(s.status!=="all"?"Đang lọc":"Bộ lọc","filter","","SlidersHorizontal")}</div>
            <div id="catalog-list">${listing()}</div>`;
    }
    function listing(){
        let rows=packages[s.group].ids.map(id=>{
            const [name,,topic]=tests[id],progress=s.active===id,status=progress?"Đang làm":s.recent.some(x=>x.id===id)?"Đã làm":"Chưa làm";
            return {name,topic,id,status,progress};
        }).filter(e=>(e.name+" "+e.topic).toLocaleLowerCase("vi").includes(s.query.trim().toLocaleLowerCase("vi"))&&(s.status==="all"||e.status===s.status));
        if(s.sort==="az")rows.sort((a,b)=>a.name.localeCompare(b.name,"vi"));
        if(!rows.length)return `<div class="card empty"><h3>Không tìm thấy đề phù hợp</h3><p>Thử đổi từ khóa, mức độ hoặc trạng thái.</p>${btn("Xóa bộ lọc","reset-search","outline","RotateCcw")}</div>`;
        return `<ul class="study-grid" aria-label="Đề trong gói">${rows.map(e=>`<li><article class="study-card exam-card"><header><div><h2>${e.name}</h2><p>${e.topic}</p></div></header>
            <dl>${fact("Trạng thái",statusTag(e.status))}${fact("Số câu","50 câu")}${fact("Thời gian","90 phút")}${fact("Ngày đăng",published[e.id]||showDate(packageMeta[s.group].opens))}</dl>
            <footer>${btn("Xem lịch sử","exam-history","small ghost","History",e.id)}${e.progress?btn("Tiếp tục","resume","small primary","ArrowRight"):btn("Vào làm","detail","small primary","ArrowRight",e.id)}</footer>
            </article></li>`).join("")}</ul>`;
    }
    function historyList(){
        const rows=s.recent.map((r,i)=>({r,i})).filter(({r})=>s.historyExam===null||s.historyExam===r.id);
        if(!rows.length)return `<div class="empty"><div class="square-icon">${icon("History")}</div><h3>Đề này chưa có lượt nộp</h3><p>Kết quả sẽ xuất hiện ở đây sau khi nộp bài.</p>${btn("Về danh sách đề","catalog","outline","ArrowLeft")}</div>`;
        return `<div class="table-wrap"><table class="table"><thead><tr><th>Đề đã nộp</th><th class="small-hide">Hoàn tất</th><th>Điểm</th><th class="small-hide">Thời gian làm</th><th>Thao tác</th></tr></thead><tbody>
            ${rows.map(({r,i})=>`<tr><td>${nameCell(tests[r.id][0],packages[groupFor(r.id)].title,"ClipboardList")}</td><td class="small-hide">${r.date}</td><td><strong>${grade(r.answers).score}</strong> / 10</td>
            <td class="small-hide">${clock(r.elapsed)}</td><td>${btn("Xem kết quả","history-result","small outline","ChevronRight",i)}</td></tr>`).join("")}</tbody></table></div><p class="table-foot">${rows.length} lượt làm đã nộp</p>`;
    }

    const crumb=last=>`<div class="crumb"><button data-action="packages">Phòng luyện đề</button>${icon("ChevronRight")}<span>${last}</span></div>`;
    const heading=(title,desc,action="")=>`<header class="page-head"><div><h1>${title}</h1><p>${desc}</p></div>${action}</header>`;
    const nameCell=(name,desc,g="FileText")=>`<div class="test-name"><span class="square-icon">${icon(g)}</span><span><strong>${name}</strong><small>${desc}</small></span></div>`;
    function detail(){
        const [name,type,topic]=tests[s.selected],resume=s.selected===s.active;
        const nav='<div class="crumb"><button data-action="packages">Phòng luyện đề</button>'+icon("ChevronRight")+
          '<button data-action="catalog">'+packages[s.group].title+'</button>'+icon("ChevronRight")+'<span>Chi tiết đề</span></div>';
        return `${nav}${heading(name,topic)}
            <div class="detail-grid"><section class="card pad"><div class="card-head"><h2>Thông tin đề luyện</h2>${tag(type,"red")}</div>
            <dl class="data-points exam-facts"><div><dt>Thời gian</dt><dd>90 phút</dd></div><div><dt>Số câu</dt><dd>50 câu</dd></div></dl>
            <h3>Cấu trúc bài làm</h3><div class="line split group-row"><div><strong>Phần I · Trắc nghiệm</strong><p>Chọn một đáp án cho mỗi câu.</p></div>${tag("40 câu")}</div>
            <div class="line split group-row"><div><strong>Phần II · Đúng / Sai</strong><p>Chọn Đúng hoặc Sai cho từng nhận định.</p></div>${tag("10 câu")}</div></section>
            <section class="card pad"><div class="square-icon">${icon("CirclePlay")}</div><h2 style="margin-top:10px">Trước khi bắt đầu</h2>
            <ul class="info-list"><li>${icon("Timer")}Đồng hồ tiếp tục chạy nếu bạn thoát.</li><li>${icon("CircleCheck")}Đáp án được lưu khi bạn chọn.</li><li>${icon("Flag")}Bài tự nộp khi hết giờ.</li></ul>
            <div class="actions">${btn(resume?"Tiếp tục làm":"Bắt đầu làm bài",resume?"resume":"start","primary","ArrowRight")}${btn("Quay lại","catalog","ghost","ArrowLeft")}</div></section></div>`;
    }


    function palette(review,mobile=false){
        const modes=review?[["all","Tất cả"],["wrong","Câu sai"],["blank","Bỏ trống"]]:[["all","Tất cả"],["blank","Chưa làm"],["marked","Đánh dấu"]];
        const shown=numbers.filter(n=>s.palette==="all"||(review?verdict(s.result.answers,n)===s.palette:s.palette==="marked"?s.marked.has(n):!answered(s.answers,n)));
        const done=count(review?s.result.answers:s.answers);
        const blocks=items=>items.map(n=>{
            const v=review?verdict(s.result.answers,n):answered(s.answers,n)?"answered":"";
            return `<button class="number ${v==="blank"?"":v} ${n===s.n?"current":""} ${!review&&s.marked.has(n)?"marked":""}" data-action="jump" data-value="${n}" aria-label="Câu ${n}" ${n===s.n?'aria-current="true"':""}>${n}</button>`;
        }).join("");
        const drawGroup=(label,items)=>items.length
            ? '<div class="palette-group"><h3 class="palette-label">'+label+'</h3><div class="numbers">'+blocks(items)+'</div></div>'
            : "";
        return `<section class="card palette ${mobile?"":"hide-mobile"}" aria-label="Bảng câu hỏi"><div class="split"><h2>Bảng câu hỏi</h2><div class="palette-head"><span>${done}/50 câu đã làm</span>${mobile&&!review?btn("","mobile-palette","icon-only small ghost","X","","aria-label=\"Đóng bảng câu hỏi\""):""}</div></div>
          <div class="progress"><span style="width:${done*2}%"></span></div>
          <div class="segments">${modes.map(([v,label])=>`<button class="segment ${s.palette===v?"on":""}" data-action="palette-filter" data-value="${v}" aria-pressed="${s.palette===v}">${label}</button>`).join("")}</div>
          ${drawGroup("Phần I · Trắc nghiệm",shown.filter(n=>n<=40))}${drawGroup("Phần II · Đúng / Sai",shown.filter(n=>n>40))}${shown.length?"":'<p class="subcap">Không có câu hỏi trong nhóm này.</p>'}
          <div class="legend"><span><i class="dot ${review?"right":"answered"}"></i>${review?"Đúng":"Đã làm"}</span><span><i class="dot ${review?"wrong":"marked"}"></i>${review?"Sai":"Đã đánh dấu"}</span><span><i class="dot"></i>${review?"Bỏ trống":"Chưa làm"}</span><span><i class="dot current"></i>Đang xem</span></div></section>`;
    }
    function mcq(row,value,review){
        return `<div class="answers" role="group" aria-label="Các đáp án">${row.options.map((answer,i)=>{
            const right=review&&i===row.correct,wrong=review&&i===value&&!right;
            const cls=right?"correct":wrong?"wrong":i===value&&!review?"selected":"";
            const selected=!review&&i===value;
            const label=right?(i===value?"Đã chọn · Đáp án đúng":"Đáp án đúng"):wrong?"Bạn đã chọn":selected?"Đã chọn":"";
            const content=`<span class="letter">${"ABCD"[i]}</span><span class="answer-text">${answer}</span>${label?`<span class="result-label ${selected?"selected-label":""}">${label}</span>`:""}`;
            return review?`<div class="answer ${cls}">${content}</div>`:`<button type="button" class="answer ${cls}" data-action="answer" data-value="${i}" aria-pressed="${i===value}">${content}</button>`;
        }).join("")}</div>`;
    }
    function tf(row,value,review){
        return `<div class="tf-panel">${row.statements.map((text,i)=>{
            const pills=[true,false].map(v=>{
                const selected=value?.[i]===v;
                const cls=review?(v===row.correct[i]?"right":selected?"wrong":""):selected?"picked":"";
                return btn(v?"Đúng":"Sai",review?"":"tf","small "+cls,"",`${i},${v}`,`aria-label="Nhận định ${i+1}: ${v?"Đúng":"Sai"}" aria-pressed="${selected}"`);
            }).join("");
            return `<div class="tf-row"><p><strong>${String.fromCharCode(97+i)}.</strong> ${text}</p><div class="tf-choice">${pills}</div></div>`;
        }).join("")}</div>`;
    }
    function questionCard(review){
        const row=question(s.n),value=(review?s.result.answers:s.answers)[s.n],marked=s.marked.has(s.n),check=review?verdict(s.result.answers,s.n):"";
        return `<section class="card question"><div class="split"><div><p class="q-label">Câu ${s.n} <span class="muted" style="font-size:13px;font-weight:500">/ 50</span></p><span class="q-extra">Phần ${s.n<=40?"I · Trắc nghiệm":"II · Đúng / Sai"} · ${row.topic}</span></div>
          ${review?tag(check==="right"?"Trả lời đúng":check==="wrong"?"Trả lời sai":"Bỏ trống",check==="right"?"green":check==="wrong"?"red":""):btn(marked?"Đã đánh dấu":"Đánh dấu câu","mark","small "+(marked?"flagged":""),"Bookmark","",`aria-pressed="${marked}"`)}</div>
          <p class="question-text">${row.text}</p>${codeWindow(s.n)}
          ${Array.isArray(row.correct)?tf(row,value,review):mcq(row,value,review)}
          ${review?`<div class="explainer"><h3>Giải thích</h3><p>${row.explanation}</p></div>`:""}
          <footer><div class="actions">${btn("Câu trước","previous","small","ChevronLeft","",s.n===1?"disabled":"")}${!review?btn("Xóa đáp án","clear","small ghost","X","",value===undefined?"disabled":""):""}</div>
          <div class="actions">${!review?btn("Bảng câu","mobile-palette","small mobile-palette","LayoutGrid"):""}${btn("Câu tiếp","next","small outline","ChevronRight","",s.n===50?"disabled":"")}</div></footer></section>`;
    }
    function exam(){
        return `<section class="card exam-top" aria-label="Điều khiển bài làm">${btn(`<span class="escape-label">Thoát</span>`,"exit","ghost","ArrowLeft","","aria-label=\"Thoát bài làm\" title=\"Thoát bài làm\"")}
            <div class="grow"><h3>${tests[s.active??s.selected][0]}</h3><p>50 câu · 90 phút</p></div><span class="topsave">${icon("CircleCheck")}Đã lưu đáp án</span>
            ${btn("","keyboard","icon-only","Keyboard","","aria-label=\"Phím tắt\" title=\"Phím tắt\"")}
            <span class="time ${s.seconds<301?"urgent":""}" aria-label="Thời gian còn lại">${icon("Clock")}<span data-clock>${clock(s.seconds)}</span></span>${btn("Nộp bài","submit","primary","Send")}</section>
            <div class="workspace">${questionCard(false)}${palette(false)}${s.mobilePalette?`<div class="mobile-palette" role="dialog" aria-modal="true" aria-label="Bảng câu hỏi">${palette(false,true)}</div>`:""}</div>`;
    }
    function review(){
        return `${crumb("Kết quả / Xem đáp án")}${heading("Xem lại bài làm",tests[s.result.id][0],btn("Về kết quả","result","","ArrowLeft"))}
          <div class="workspace">${questionCard(true)}${palette(true,true)}</div>`;
    }

    const demoCode={
        12:{language:"Python",lines:[
            "numbers = [2, 4, 6, 8]","total = 0","for number in numbers:","    if number % 4 == 0:","        total += number","print(total)"
        ]},
        18:{language:"Python",lines:[
            "def points(values):","    total = 0","    for index, value in enumerate(values):","        if value < 0:","            continue",
            "","        if index % 2 == 0:","            total += value","        else:","            total += value // 2","",
            "    return total","","marks = [8, -2, 6, 5, 10]","result = points(marks)","print(result)"
        ]},
        26:{language:"SQL",lines:[
            "SELECT COUNT(*) AS bai_dat","FROM ket_qua","WHERE diem >= 7.0","  AND trang_thai = 'da_nop';"
        ]}
    };
    theory[17]=q("Đoạn chương trình sau in ra giá trị nào?",["13","24","26","29"],2,
        "Ba phần tử ở vị trí chẵn góp 8 + 6 + 10. Điểm âm bị bỏ qua, giá trị 5 ở vị trí lẻ góp 5 // 2 = 2. Tổng bằng 26.");
    theory[25]=q("Truy vấn SQL sau đếm những bản ghi nào?",[
        "Mọi lượt làm trong bảng.","Các lượt đã nộp bất kể điểm.","Các lượt đã nộp đạt từ 7 điểm trở lên.","Các lượt chưa nộp có điểm dưới 7."
    ],2,"Hai điều kiện nối bằng AND, nên bản ghi phải đồng thời đã nộp và có điểm từ 7 trở lên.","Cơ sở dữ liệu");
    function highlight(line){
        const pattern=/\b(?:def|for|in|if|else|continue|return|SELECT|AS|FROM|WHERE|AND|COUNT)\b|\b\d+(?:\.\d+)?\b/g;
        let out="",start=0;
        for(const token of line.matchAll(pattern)){
            out+=esc(line.slice(start,token.index))+`<span class="code-token-${/^\d/.test(token[0])?"num":"key"}">${esc(token[0])}</span>`;
            start=token.index+token[0].length;
        }
        return out+esc(line.slice(start));
    }
    function codeWindow(n,expanded=false){
        const code=demoCode[n];
        if(!code)return "";
        const label=code.language+(code.lines.length>10?" · "+code.lines.length+" dòng":"");
        const rows=code.lines.map((line,i)=>`<span class="code-row"><span class="code-line" aria-hidden="true">${i+1}</span><span>${highlight(line)||" "}</span></span>`).join("");
        return `<div class="code-window"><div class="code-toolbar"><strong>${label}</strong>${!expanded&&code.lines.length>10?`<button data-action="expand-code">${icon("ExternalLink")} Mở rộng</button>`:""}</div><pre tabindex="0" aria-label="Đoạn mã ${code.language}"><code>${rows}</code></pre></div>`;
    }
    const suggestedExams={"Python":2,"Mạng máy tính":3,"Cơ sở dữ liệu":4,"An toàn thông tin":7,"Thuật toán":8};
    function result(){
        const responses=s.result.answers,g=grade(responses),wrong=numbers.filter(n=>verdict(responses,n)==="wrong");
        const list=wrong.length?`<ul class="wrong-list">${wrong.map(n=>`<li data-wrong="${n}"><span class="label"><span class="wrong-index" aria-hidden="true">${icon("CircleX")}</span>Câu ${n}</span>${btn("Xem lời giải","solution","small outline","ChevronRight",n,`aria-label="Xem lời giải câu ${n}"`)}</li>`).join("")}</ul>`:
            `<p class="subcap">Lượt làm này chưa có câu trả lời sai.</p>`;
        const topics=Object.entries(suggestedExams).map(([topic,id])=>{
            const involved=numbers.filter(n=>question(n).topic===topic&&verdict(responses,n)!=="blank");
            const missed=involved.filter(n=>verdict(responses,n)==="wrong").length;
            return {topic,id,attempted:involved.length,missed};
        }).filter(item=>item.missed>0).sort((a,b)=>b.missed-a.missed||b.missed/b.attempted-a.missed/a.attempted);
        const suggestions=topics.length?`<ul class="topic-suggestions">${topics.slice(0,3).map(t=>`<li><span><strong>${t.topic}</strong><small>Sai ${t.missed}/${t.attempted} câu đã trả lời</small></span>${btn("Luyện chủ đề","topic-practice","small outline","ArrowRight",t.id)}</li>`).join("")}</ul>`:`<p class="subcap">Chưa đủ dữ liệu từ các câu sai để gợi ý chủ đề.</p>`;
        const breakdown=Object.keys(suggestedExams).map(topic=>{
            const cells=numbers.filter(n=>question(n).topic===topic);
            const right=cells.filter(n=>verdict(responses,n)==="right").length;
            const percent=Math.round(right/cells.length*100);
            return '<div class="topic"><div class="split"><strong>'+topic+'</strong><span class="muted">'+right+'/'+cells.length+' đúng</span></div><div class="progress"><span style="width:'+percent+'%"></span></div></div>';
        }).join("");
        return `${crumb("Kết quả")}${heading("Kết quả bài luyện",tests[s.result.id][0],
            `<div class="actions">${btn("Luyện lại","retry","","RotateCcw")}${btn("Xem toàn bộ đáp án","review","","ListChecks")}</div>`)}
          <div class="stack"><div class="card pad result-strip"><div class="score"><span class="muted">Điểm</span><strong>${g.score}<small>/ 10</small></strong>${tag("Đã nộp bài","green")}</div>
          <dl class="points"><div><dt>Câu đúng</dt><dd class="good">${g.right}</dd></div><div><dt>Câu sai</dt><dd class="bad">${g.wrong}</dd></div><div><dt>Bỏ trống</dt><dd>${g.blank}</dd></div><div><dt>Thời gian làm</dt><dd>${clock(s.result.elapsed)}</dd></div></dl></div>
          <div class="result-next"><section class="card"><h2>Câu hỏi cần xem lại</h2><p class="subcap">${wrong.length} câu trả lời sai</p>${list}</section>
            <section class="card"><h2>Chủ đề nên luyện</h2><p class="subcap">Gợi ý từ những câu trả lời sai trong lượt này.</p>${suggestions}</section></div><details class="card result-breakdown"><summary>Kết quả theo chủ đề</summary><div class="topics">${breakdown}</div></details></div>`;
    }

    function dialog(title,glyph,description,actions,{locked=false,variant="",descriptionId=""}={}){
        return `<div class="overlay"><section class="dialog ${variant}" role="dialog" aria-modal="true" aria-labelledby="dialog-title"
            ${descriptionId?`aria-describedby="${descriptionId}"`:""}>
            <div class="card-head"><div class="square-icon">${icon(glyph)}</div>${locked?"":btn("","close","icon-only small ghost","X","","aria-label=\"Đóng\"")}</div>
            <h2 id="dialog-title">${title}</h2>${description}<div class="actions">${actions}</div></section></div>`;
    }
    function modal(){
        const n=count(s.answers), close=btn("Đã hiểu","close","primary","Check");
        const options=(values,selected)=>values.map(v=>`<option value="${v}" ${selected===v?"selected":""}>${v==="all"?"Tất cả":v}</option>`).join("");
        switch(s.modal){
            case "activation-success":return activationSuccess(s.unlockedByCode,true);
            case "code-full":return dialog("Đoạn mã · Câu "+s.n,"FileText",codeWindow(s.n,true),btn("Đóng","close","outline","X"),{variant:"code-dialog"});
            case "filter":return dialog("Bộ lọc đề luyện","SlidersHorizontal",`<div class="filter-fields">
                <label class="field">Trạng thái<select id="filter-status">${options(["all","Chưa làm","Đang làm","Đã làm"],s.status)}</select></label></div>`,
                btn("Đặt lại","reset-filter","ghost","RotateCcw")+btn("Áp dụng","apply-filter","primary","Check"));
            case "help":return dialog("Cách làm bài","CircleHelp",`<p>Khi bấm bắt đầu, đồng hồ sẽ đếm ngược.</p><ul><li>Đáp án được lưu khi bạn chọn.</li><li>Có thể đánh dấu câu để quay lại sau.</li><li>Hết giờ, bài sẽ tự nộp.</li></ul>`,close);
            case "keyboard":return dialog("Phím tắt khi làm bài","Keyboard",`<ul class="info-list"><li><kbd class="key">A</kbd> <kbd class="key">B</kbd> <kbd class="key">C</kbd> <kbd class="key">D</kbd> Chọn đáp án trắc nghiệm</li>
                <li><kbd class="key">←</kbd> <kbd class="key">→</kbd> Đổi câu hỏi</li><li><kbd class="key">Esc</kbd> Đóng hộp thoại</li></ul>`,close);
            case "exit":return dialog("Thoát bài làm?","LogOut",`<p>Đã lưu ${n}/50 câu. Bạn có thể quay lại từ Phòng luyện đề.</p><div class="warning">Đồng hồ vẫn tiếp tục chạy khi bạn thoát.</div>`,
                btn("Ở lại làm bài","close")+btn("Thoát bài làm","leave","outline","LogOut"));
            case "start":return dialog("Bắt đầu làm bài?","Timer",
                `<p id="start-confirm-hint">Bạn sắp làm <strong>${esc(tests[s.selected][0])}</strong>. Đồng hồ sẽ chạy khi bạn xác nhận.</p>
                <dl class="start-facts"><div><dt>Thời gian</dt><dd>90 phút</dd></div><div><dt>Số câu</dt><dd>50 câu</dd></div></dl>`,
                btn("Quay lại","close","","","","data-start-cancel")+btn("Bắt đầu làm bài","start-confirm","primary","ArrowRight"),
                {variant:"start-dialog",descriptionId:"start-confirm-hint"});
            case "replace":return dialog("Bạn đang có bài chưa nộp","Timer",`<p>${tests[s.active][0]} đang làm dở. Nếu bắt đầu đề mới, bạn sẽ bỏ lượt làm hiện tại.</p>`,
                btn("Tiếp tục đề cũ","resume")+btn("Bắt đầu đề mới","start-confirm","primary","ArrowRight"));
            case "submit":return dialog("Xác nhận nộp bài","Send",`<p>Sau khi nộp, bài làm sẽ được chấm và khóa đáp án.</p>
                <dl class="data-points"><div><dt>Đã làm</dt><dd>${n}/50</dd></div><div><dt>Chưa làm</dt><dd>${50-n}</dd></div><div><dt>Thời gian còn</dt><dd data-clock>${clock(s.seconds)}</dd></div></dl>
                ${n<50?`<div class="warning">Bạn còn ${50-n} câu chưa trả lời đủ.</div>`:""}`,btn("Tiếp tục làm","close")+btn("Xác nhận nộp","confirm","primary","Send"));
            case "timeout":return dialog("Đã hết thời gian làm bài","Timer",`<p>Bài làm đã tự nộp với các đáp án đã lưu. Bạn có thể xem điểm và lời giải.</p>`,
                btn("Xem kết quả","result","primary","ArrowRight"),{locked:true});
            default:return "";
        }
    }


    function states(){
        const section=(title,buttons)=>`<section class="card board-section"><h2>${title}</h2><div class="actions">${buttons.join("")}</div></section>`;
        const sample=(label,style,n)=>`<div class="sample"><button class="number ${style}">${n}</button><span>${label}</span></div>`;
        return `${heading("Nút bấm và trạng thái","Các nút trong Phòng luyện đề theo từng bước làm bài.")}
          <div class="board-grid">
            ${section("Gói luyện và danh sách đề",[btn("Xem đề","","primary","ChevronRight"),btn("Nhập mã kích hoạt","","outline","KeyRound"),btn("Về các gói","","ghost","ArrowLeft"),btn("Lịch sử làm bài","","","History"),btn("Bộ lọc","","","SlidersHorizontal"),btn("Đặt lại","","ghost","RotateCcw"),btn("Áp dụng","","primary","Check"),btn("Xóa bộ lọc","","outline","X"),btn("Vào làm","","small primary","ArrowRight"),btn("Cách làm bài","","","CircleHelp"),btn("Xem lịch sử","","small ghost","History")])}
            ${section("Vào đề và tiếp tục",[btn("Bắt đầu làm bài","","primary","ArrowRight"),btn("Tiếp tục làm","","primary","ArrowRight"),btn("Quay lại","","ghost","ArrowLeft"),btn("Bắt đầu đề mới","","primary","ArrowRight")])}
            ${section("Trong lúc làm",[btn("Câu trước","","small","ChevronLeft"),btn("Câu tiếp","","small outline","ChevronRight"),btn("Đánh dấu câu","","small","Bookmark"),btn("Đã đánh dấu","","small flagged","Bookmark"),btn("Xóa đáp án","","small ghost","X"),btn("Bảng câu","","small","LayoutGrid")])}
            ${section("Thoát và nộp bài",[btn("Nộp bài","","primary","Send"),btn("Xác nhận nộp","","primary","Send"),btn("Tiếp tục làm"),btn("Ở lại làm bài"),btn("Thoát bài làm","","outline","LogOut"),btn("","","icon-only small ghost","X","","aria-label=\"Đóng\"")])}
            ${section("Sau khi nộp",[btn("Xem kết quả","","outline","ArrowRight"),btn("Xem lời giải","","small outline","ChevronRight"),btn("Luyện chủ đề","","small outline","ArrowRight"),btn("Xem toàn bộ đáp án","","","ListChecks"),btn("Luyện lại","","","RotateCcw"),btn("Về kết quả","","","ArrowLeft"),btn("Về danh sách","","ghost","ArrowLeft")])}
            ${section("Điều hướng và phím tắt",[btn("Mở điều hướng","","small","Menu"),btn("Phím tắt","","small","Keyboard"),btn("Đã hiểu","","primary","Check"),`<kbd class="key">A–D</kbd> <kbd class="key">←</kbd> <kbd class="key">→</kbd> <kbd class="key">Esc</kbd>`])}
            <section class="card board-section"><h2>Trạng thái nút và ô câu hỏi</h2><div class="state-set">
            ${[["Mặc định",""],["Rê chuột","is-hover"],["Focus bàn phím","is-focus"],["Vô hiệu hóa",""]].map(([label,cls],i)=>`<div class="sample">${btn("Câu tiếp","","small outline "+cls,"ChevronRight","",i===3?"disabled":"")}<span>${label}</span></div>`).join("")}
            </div><div class="state-set" style="margin-top:15px">${sample("Chưa làm","",2)}${sample("Đã làm","answered",4)}${sample("Đang xem","answered current",12)}${sample("Đánh dấu","marked",6)}${sample("Sai","wrong",8)}</div></section>
            <section class="card board-section"><h2>Trạng thái đáp án</h2><div class="answers">
            ${[["A","Chưa chọn",""],["B","Đã chọn","selected"],["C","Đáp án đúng","correct"],["D","Trả lời sai","wrong"]].map(([letter,label,cls])=>`<div class="answer ${cls}"><span class="letter">${letter}</span><span>${label}</span></div>`).join("")}
            </div><div class="actions" style="margin-top:9px"><div class="tf-choice">${btn("Đúng","","small picked")}${btn("Sai","","small")}</div>${tag("Chưa làm")}${tag("Đang làm","amber")}${tag("Đã làm","green")}</div></section>
          </div>`;
    }
    function render(){
        const view={packages:packageList,catalog,detail,exam,result,review,states,history:historyPage,activation:activationPage}[s.view];
        app.innerHTML=shell(view())+modal()+(s.toast?`<div class="toast" role="status">${s.toast}</div>`:"");
        const celebrating=s.modal==="activation-success";
        document.body.classList.toggle("activation-celebrating",celebrating);
        if(!s.modal)return;
        if(celebrating||s.modal==="start"||s.modal==="replace")app.firstElementChild.inert=true;
        if(celebrating)app.querySelector("#activation-success-title").focus({preventScroll:true});
        else app.querySelector(s.modal==="start"?"[data-start-cancel]":'[role="dialog"] button:not(:disabled)')?.focus({preventScroll:true});
    }
    function notice(message){
        clearTimeout(toastTimer);
        s.toast=message;
        toastTimer=setTimeout(()=>{s.toast="";document.querySelector(".toast")?.remove();},1800);
    }
    function finish(auto=false){
        const result={answers:structuredClone(s.answers),id:s.active??s.selected,elapsed:5400-s.seconds,date:new Intl.DateTimeFormat("vi-VN",{dateStyle:"short",timeStyle:"short"}).format(new Date())};
        Object.assign(s,{result,group:groupFor(result.id),active:null,running:false,view:"result",compact:false,modal:auto?"timeout":""});
        s.recent.unshift(result);
    }
    function work(name,v){
        const lastView=s.view, lastModal=s.modal;
        switch(name){
            case "sidebar":if(innerWidth<=680)s.mobile=!s.mobile;else s.compact=!s.compact;break;
            case "packages":Object.assign(s,{view:"packages",compact:false,mobile:false,modal:"",tab:"tests"});break;
            case "package":
                if(!["open","free"].includes(packState(Number(v))))return;
                Object.assign(s,{view:"catalog",group:Number(v),compact:false,mobile:false,tab:"tests",query:"",status:"all",sort:"default",modal:""});
                break;
            case "activated-packs":
                Object.assign(s,{view:"packages",packQuery:"",modal:""});
                break;
            case "activate-pack":
                if(packState(Number(v))!=="locked")return;
                Object.assign(s,activationState(Number(v)));
                break;
            case "activation":
                Object.assign(s,activationState());
                break;
            case "history":Object.assign(s,{view:"history",historyExam:null,compact:false,mobile:false,modal:""});break;
            case "exam-history":Object.assign(s,{view:"history",historyExam:Number(v),compact:false,mobile:false,modal:""});break;
            case "clear-package":s.packQuery="";break;
            case "catalog":Object.assign(s,{view:"catalog",compact:false,mobile:false,modal:"",tab:"tests"});break;

            case "detail":s.selected=Number(v);s.view="detail";break;
            case "resume":Object.assign(s,{view:"exam",group:groupFor(s.active),running:true,palette:"all",modal:""});break;
            case "start":
                if(s.view!=="detail"||s.active===s.selected)return;
                s.modal=s.active===null?"start":"replace";
                break;
            case "start-confirm":
                // Chỉ khởi tạo lượt làm và chạy đồng hồ sau khi học viên xác nhận.
                if(s.view!=="detail"||!["start","replace"].includes(s.modal))return;
                Object.assign(s,{view:"exam",active:s.selected,compact:true,answers:{},marked:new Set(),n:1,seconds:5400,running:true,palette:"all",modal:""});break;
            case "jump":s.n=Number(v);s.mobilePalette=false;break;
            case "previous":s.n=Math.max(1,s.n-1);break;
            case "next":s.n=Math.min(50,s.n+1);break;
            case "palette-filter":s.palette=v;break;
            case "mobile-palette":s.mobilePalette=!s.mobilePalette;break;
            case "answer":s.answers[s.n]=Number(v);break;
            case "tf":{
                const [i,truth]=v.split(",");
                const choices=Array.isArray(s.answers[s.n])?[...s.answers[s.n]]:Array(4).fill(null);
                choices[Number(i)]=truth==="true";
                s.answers[s.n]=choices;break;
            }
            case "mark":if(s.marked.has(s.n))s.marked.delete(s.n);else s.marked.add(s.n);break;
            case "clear":delete s.answers[s.n];notice("Đã xóa lựa chọn ở câu "+s.n+".");break;
            case "filter":case "help":case "keyboard":case "submit":case "exit":s.modal=name;break;
            case "close":s.modal="";break;
            case "reset-filter":
                document.querySelector("#filter-status").value="all";
                return;
            case "apply-filter":
                Object.assign(s,{status:document.querySelector("#filter-status").value,modal:""});break;
            case "reset-search":Object.assign(s,{query:"",status:"all",sort:"default"});break;
            case "confirm":finish();break;
            case "leave":Object.assign(s,{view:"catalog",tab:"tests",compact:false,modal:""});break;
            case "history-result":Object.assign(s,{result:s.recent[Number(v)],group:groupFor(s.recent[Number(v)].id),view:"result",compact:false});break;
            case "result":Object.assign(s,{view:"result",modal:"",compact:false});break;
            case "review":Object.assign(s,{view:"review",n:12,compact:true,palette:"all"});break;
            case "solution":Object.assign(s,{view:"review",n:Number(v),compact:true,palette:"wrong"});break;
            case "topic-practice":Object.assign(s,{view:"detail",selected:Number(v),group:groupFor(Number(v)),compact:false});break;
            case "expand-code":s.modal="code-full";break;
            case "retry":Object.assign(s,{selected:s.result.id,group:groupFor(s.result.id),view:"detail"});break;
        }
        if(s.view==="activation"){
            const hash="#ma-kich-hoat"+(s.unlockId===null?"":"/"+s.unlockId);
            if(location.hash!==hash)history.pushState(null,"",hash);
        }else if(activationHash()){
            const page=new URL(location.href);
            page.hash="";
            history.pushState(null,"",page.href);
        }
        render();
        if(s.view!==lastView){window.scrollTo(0,0);}
        if(name==="close"){
            if(["start","replace"].includes(lastModal))app.querySelector('[data-action="start"]')?.focus({preventScroll:true});
            if(lastModal==="activation-success")app.querySelector("#activation-success-title")?.focus();
        }
        if(s.view==="activation"&&(name==="activation"||name==="activate-pack"))app.querySelector("#activation-code").focus({preventScroll:true});
    }
    app.addEventListener("click",event=>{
        const target=event.target.closest("button[data-action]");
        if(target&&!target.disabled)work(target.dataset.action,target.dataset.value);
    });
    app.addEventListener("submit",event=>{
        if(event.target.id!=="activation-redeem")return;
        event.preventDefault();
        s.unlockValue=activation.normalize(new FormData(event.target).get("code"));
        const result=activation.redeem(s.unlockValue);
        s.unlockError=result.error||"";
        s.unlockedByCode=result.entry||null;
        s.modal=result.entry?"activation-success":"";
        s.unlocked=unlockedGroups();
        render();
        if(result.error)app.querySelector("#activation-code").focus({preventScroll:true});
    });
    app.addEventListener("input",event=>{
        if(event.target.id==="package-search"){
            s.packQuery=event.target.value;
            document.querySelector("#pack-grid").innerHTML=packCards();
            return;
        }
        if(event.target.id!=="test-search")return;
        s.query=event.target.value;
        document.querySelector("#catalog-list").innerHTML=listing();
    });
    app.addEventListener("change",event=>{
        if(event.target.dataset.control==="sort"){s.sort=event.target.value;render();}
    });
    document.addEventListener("keydown",event=>{
        if(event.key==="Escape"&&s.modal&&s.modal!=="timeout"){work("close");return;}
        if(event.key==="Tab"&&s.modal==="activation-success"){
            const buttons=app.querySelectorAll(".activation-celebration button");
            const first=buttons[0], last=buttons[buttons.length-1];
            if(event.shiftKey&&(document.activeElement===first||document.activeElement.id==="activation-success-title")){
                event.preventDefault();
                last.focus();
            }else if(!event.shiftKey&&document.activeElement===last){
                event.preventDefault();
                first.focus();
            }
            return;
        }
        if(event.key==="Escape"&&s.mobilePalette){work("mobile-palette");return;}
        if(s.view!=="exam"||s.modal||event.altKey||event.ctrlKey||event.metaKey||!event.target.matches||event.target.matches("input,select,textarea"))return;
        const key=event.key.toUpperCase();
        if(["ARROWLEFT","ARROWRIGHT"].includes(key)){event.preventDefault();work(key==="ARROWLEFT"?"previous":"next");}
        else if(s.n<=40&&["A","B","C","D"].includes(key)){event.preventDefault();work("answer",String("ABCD".indexOf(key)));}
    });
    setInterval(()=>{
        if(!s.running||s.active===null||s.seconds===0)return;
        s.seconds--;
        if(s.seconds===0){finish(true);render();return;}
        for(const timer of document.querySelectorAll("[data-clock]")){timer.textContent=clock(s.seconds);timer.parentElement.classList.toggle("urgent",s.seconds<301);}
    },1000);
    window.previewCase=(name)=>{
        s=fresh();
        // Ảnh ban đầu mở từ file trống; các ca xem trước mới có lượt đang làm minh họa.
        const exampleAttempt=["catalog","filter","help","empty","detail","replace","exam","true-false","submit","exit","keyboard","mobile","mobile-questions","urgent","marked","timeout"];
        if(exampleAttempt.includes(name))s.active=0;
        if(["catalog","filter","help","empty","catalog-topics"].includes(name))s.view="catalog";
        if(name==="catalog-topics")s.group=1;
        if(name==="new-exam"){Object.assign(s,{view:"detail",modal:"start"});work("start-confirm");return;}
        if(["start-confirm","mobile-start-confirm"].includes(name))Object.assign(s,{view:"detail",modal:"start"});
        if(["filter","help"].includes(name))s.modal=name;
        if(name==="empty")s.query="robot nâng cao";
        if(name==="detail"||name==="replace"){Object.assign(s,{view:"detail",selected:1,modal:name==="replace"?"replace":""});}
        if(["exam","true-false","submit","exit","keyboard","mobile","mobile-questions","urgent","marked"].includes(name)){
            Object.assign(s,{view:"exam",compact:true});
            if(name==="true-false"){s.n=41;s.answers[41]=[true,false,null,null];}
            if(["submit","exit","keyboard"].includes(name))s.modal=name;
            if(name==="mobile-questions")s.mobilePalette=true;
            if(name==="urgent")s.seconds=53;
            if(name==="marked")s.palette="marked";
        }
        if(["long-code","sql-code","code-full"].includes(name)){Object.assign(s,{view:"exam",active:0,n:name==="sql-code"?26:18,modal:name==="code-full"?"code-full":""});}
        if(name==="timeout"){s.seconds=0;finish(true);}
        if(name==="result")s.view="result";
        if(name==="review")Object.assign(s,{view:"review",compact:true,palette:"wrong"});
        if(name==="history")s.view="history";
        if(name==="exam-history"){s.view="history";s.historyExam=0;}
        if(["unlock-package","mobile-activation"].includes(name))Object.assign(s,activationState(4));
        if(name==="activation-error")Object.assign(s,activationState(4),{unlockValue:"NET-0000",unlockError:"Mã kích hoạt không hợp lệ. Kiểm tra lại mã bạn nhận được rồi thử lại."});
        if(["activation-success","mobile-activation-success"].includes(name))Object.assign(s,activationState(4),{modal:"activation-success",unlockedByCode:{code:activation.demoCode,rewards:activation.demoRewards}});
        if(name==="states")Object.assign(s,{view:"states",compact:true});
        render();
    };
    window.previewCase(new URLSearchParams(location.search).get("man"));
    if(activationHash())followActivationHash();
    window.addEventListener("hashchange",followActivationHash);
    window.addEventListener("storage",event=>{
        if(event.key!==activation.storageKey)return;
        s.unlocked=unlockedGroups();
        if(s.view==="packages")app.querySelector("#pack-grid").innerHTML=packCards();
    });

})();



