(() => {

    const node=document.querySelector("#admin"), storage="net-study-admin-v4";
    if(!node)return;
    const activation=window.netActivation;
    const topics=["Python","SQL","Mạng máy tính","Thuật toán","An toàn thông tin"];
    const levels=["Cơ bản","Trung bình","Nâng cao"];

    const gradeBands=["Lớp 10","Lớp 11","Lớp 12"];
    const tracks=["Khoa học máy tính","Tin học ứng dụng","Chung"];
    const reviewStates=["Đã duyệt","Chờ duyệt","Nháp"];
    function enrichBank(data){
        for(const [i,q] of data.questions.entries()){
            q.gradeBand??=i===9?"":gradeBands[i%3];
            q.track??=[4,8].includes(i)?"":tracks[i%3];
            q.reviewStatus??=[1,4,7,10].includes(i)?"Chờ duyệt":!q.gradeBand||!q.track?"Nháp":"Đã duyệt";
            q.updatedAt??=new Date(Date.now()-(i+1)*86400000).toISOString();
        }
        return data;
    }
    const incomplete=q=>!q.gradeBand||!q.topic||!q.track;
    const bankSpec=[
        ["gradeBand","Lớp",gradeBands],["topic","Chủ đề",topics],
        ["type","Dạng câu",["Trắc nghiệm","Đúng / Sai"]],["level","Độ khó",levels],
        ["track","Định hướng",tracks],["reviewStatus","Trạng thái",reviewStates]
    ];
    function bankState(){
        return s.bankUI??=( {page:1,filters:{},selected:new Set()} );
    }
    function questionMatches(q,filter){
        return Object.entries(filter).every(([key,value])=>!value||(value==="unclassified"?!q[key]:q[key]===value));
    }
    function bankPageInfo(){
        const view=bankState(),limit=5;
        const matches=db.questions.filter(q=>filterHit(q,s.query.trim())&&questionMatches(q,view.filters)&&(!view.missingOnly||incomplete(q))).sort((a,b)=>String(b.updatedAt).localeCompare(String(a.updatedAt)));
        const pages=Math.max(1,Math.ceil(matches.length/limit));
        view.page=Math.min(Math.max(view.page,1),pages);
        const first=(view.page-1)*limit;
        return {view,rows:matches.slice(first,first+limit),count:matches.length,pages,first};
    }
    function stampTime(value){
        const date=new Date(value);
        if(Number.isNaN(date.valueOf()))return "—";
        const day=new Intl.DateTimeFormat("vi-VN",{day:"2-digit",month:"2-digit",year:"numeric"}).format(date);
        const time=new Intl.DateTimeFormat("vi-VN",{hour:"2-digit",minute:"2-digit",hour12:false}).format(date);
        return `${day}<br><small>${time}</small>`;
    }
    function rowAction(r){
        return `<div class="actions">${btn("","peek","small icon-only ghost","Eye",r.id,'aria-label="Xem trước câu hỏi" title="Xem trước"')}${btn("","edit","small icon-only","Pencil",r.id,'aria-label="Sửa câu hỏi" title="Sửa"')}${btn("","delete","small icon-only outline","Trash2",r.id,'aria-label="Xóa câu hỏi" title="Xóa"')}</div>`;
    }
    function bankRows(){
        const {view,rows,count,pages,first}=bankPageInfo();
        const all=rows.length&&rows.every(r=>view.selected.has(r.id));
        const status=review=>tag(review,review==="Đã duyệt"?"green":review==="Chờ duyệt"?"amber":"");
        const registration=view.selected.size?`<div class="bank-selected"><span>Đã chọn <strong>${view.selected.size}</strong> câu</span>
            ${btn("Đánh dấu đã duyệt","approve-bank","small outline","Check")}${btn("Bỏ chọn","clear-selection","small ghost","X")}</div>`:"";
        if(!rows.length)return registration+`<p class="admin-empty">Không tìm thấy câu hỏi phù hợp.</p>`;
        const cols=["Mã","Nội dung câu hỏi","Lớp / Chủ đề","Dạng","Độ khó","Định hướng","Trạng thái","Cập nhật","Thao tác"];
        const buttons=Array.from({length:pages},(_,i)=>btn(String(i+1),"bank-page","small "+(i+1===view.page?"primary":""),"",String(i+1),i+1===view.page?'aria-current="page"':"")).join("");
        return `${registration}<div class="table-wrap"><table class="table admin-bank-list bank-v4"><thead><tr>
          <th><input type="checkbox" data-check-page aria-label="Chọn tất cả câu trong trang" ${all?"checked":""}></th>
          ${cols.map((label,i)=>`<th class="${[3,4,5,7].includes(i)?"hide-medium":""}">${label}</th>`).join("")}</tr></thead><tbody>
          ${rows.map(r=>`<tr data-row="${r.id}" class="${view.selected.has(r.id)?"bank-row-selected":""}">
             <td><input type="checkbox" data-q-select="${r.id}" aria-label="Chọn câu ${r.id}" ${view.selected.has(r.id)?"checked":""}></td>
             <td class="id">${r.id}</td><td><h3>${esc(r.prompt)}</h3>${r.code?`<div class="desc">${esc(r.language)} · Có đoạn mã</div>`:""}</td>
             <td class="bank-class"><span>${esc(r.gradeBand||"Chưa chọn lớp")}</span><small>${esc(r.topic||"Chưa có chủ đề")}</small></td>
             <td class="hide-medium">${esc(r.type)}</td><td class="hide-medium">${esc(r.level)}</td>
             <td class="hide-medium">${esc(r.track||"Chưa phân loại")}</td><td>${status(r.reviewStatus)}</td>
             <td class="hide-medium bank-time">${stampTime(r.updatedAt)}</td><td>${rowAction(r)}</td></tr>`).join("")}
          </tbody></table></div><footer class="bank-pager"><span>Hiển thị ${first+1}–${first+rows.length} trong ${count} câu</span><nav aria-label="Chọn trang ngân hàng">${buttons}</nav></footer>`;
    }
    function bankMetrics(){
        const total=db.questions.length,pending=db.questions.filter(q=>q.reviewStatus==="Chờ duyệt").length,missing=db.questions.filter(incomplete).length;
        return `<div class="bank-metrics">
           ${[["Tổng câu hỏi",total,"",""],["Chờ kiểm duyệt",pending,"pending","bank-pending"],["Thiếu phân loại",missing,"missing","bank-missing"]].map(([label,count,tone,action])=>
           action?`<button class="bank-stat ${tone}" data-action="${action}"><strong>${count}</strong><span>${label}</span></button>`:`<div class="bank-stat"><strong>${count}</strong><span>${label}</span></div>`).join("")}</div>`;
    }
    function bankPage(){
        const view=bankState();
        return `${heading("Ngân hàng câu hỏi","Quản lý phân loại, nội dung và trạng thái kiểm duyệt.",btn("Thêm câu hỏi","new","primary","Plus"))}
           ${bankMetrics()}<section class="card"><div class="admin-controls">
           <label class="search">${icon("Search")}<input type="search" id="admin-search" placeholder="Tìm mã hoặc nội dung câu hỏi" aria-label="Tìm mã hoặc nội dung câu hỏi" value="${esc(s.query)}"></label>
           ${btn("Xóa bộ lọc","clear-bank-filters","small ghost","X")}</div>
           ${view.missingOnly?`<p class="bank-context">Đang lọc các câu thiếu phân loại</p>`:""}<div class="bank-filters">${bankSpec.map(([key,label,values])=>{
                const emptyChoice=["gradeBand","track"].includes(key)?[["unclassified","Chưa phân loại"]]:[];
                return field(label,select("bank-"+key,[["","Tất cả"],...values,...emptyChoice],view.filters[key]||""));
           }).join("")}</div><div id="admin-rows">${bankRows()}</div></section>`;
    }

    function fixtures(){
        const packs=[
            {id:"G01",name:"Gói luyện tổng hợp",access:"Theo gói",expires:"2027-05-31",status:"Đang mở",description:"Ôn lại nhiều chủ đề Tin học trong một đề."},
            {id:"G02",name:"Gói luyện theo chuyên đề",access:"Theo gói",expires:"2027-05-31",status:"Đang mở",description:"Python, mạng máy tính và cơ sở dữ liệu."},
            {id:"G03",name:"Gói thi thử",access:"Miễn phí",expires:"",status:"Đang mở",description:"Làm đề có đồng hồ đếm ngược."},
            {id:"G04",name:"Gói ôn cuối tuần",access:"Theo gói",expires:"",status:"Nháp",description:"Chuẩn bị nội dung."}
        ];
        const exams=[
            {id:"D01",name:"Đề luyện tổng hợp 01",pack:"G01",duration:90,parts:2,level:"Cơ bản",status:"Đang mở",description:"Python, mạng máy tính và cơ sở dữ liệu.",questions:["C012","C018","C026","C041"]},
            {id:"D02",name:"Chuyên đề Python",pack:"G02",duration:45,parts:1,level:"Trung bình",status:"Đang mở",description:"Điều kiện và vòng lặp.",questions:["C012","C018"]},
            {id:"D03",name:"Đề thi thử số 01",pack:"G03",duration:90,parts:2,level:"Trung bình",status:"Nháp",description:"Bài luyện có giới hạn thời gian.",questions:["C026"]}
        ];
        const python="numbers = [2, 4, 6, 8]\ntotal = 0\nfor number in numbers:\n    if number % 4 == 0:\n        total += number\nprint(total)";
        const items=[
            ["C012","Python","Cơ bản","Trắc nghiệm","Python","Sau khi chạy đoạn chương trình Python sau, màn hình in ra giá trị nào?",python,["4","8","12","20"],"C","Hai số 4 và 8 chia hết cho 4, tổng bằng 12."],
            ["C018","Python","Trung bình","Trắc nghiệm","Python","Đoạn chương trình duyệt danh sách điểm cho kết quả bao nhiêu?","def points(values):\n    return sum(x for x in values if x >= 0)\n\nprint(points([8, -2, 6, 5, 10]))",["13","24","26","29"],"D","Bỏ giá trị âm, tổng các điểm còn lại bằng 29."],
            ["C026","SQL","Trung bình","Trắc nghiệm","SQL","Truy vấn SQL đếm những lượt làm nào?","SELECT COUNT(*)\nFROM ket_qua\nWHERE diem >= 7.0\n  AND trang_thai = 'da_nop';",["Mọi lượt làm","Lượt đã nộp bất kể điểm","Lượt đã nộp có điểm từ 7","Lượt chưa nộp"],"C","Cả hai điều kiện phải đúng vì dùng AND."],
            ["C041","SQL","Cơ bản","Đúng / Sai","Không có","Hãy đánh giá các nhận định về khóa chính trong cơ sở dữ liệu.","",["Khóa chính cần duy nhất.","Hai hàng có thể cùng khóa chính.","SELECT đọc dữ liệu.","Khóa chính bắt buộc là họ và tên."],["Đúng","Sai","Đúng","Sai"],"Khóa chính dùng để định danh bản ghi."],
            ["C047","Mạng máy tính","Cơ bản","Trắc nghiệm","Không có","Giao thức nào phân giải tên miền thành địa chỉ IP?","",["FTP","DNS","HTTP","SMTP"],"B","DNS phân giải các tên miền."],
            ["C052","An toàn thông tin","Cơ bản","Trắc nghiệm","Không có","Cách nào tăng bảo mật tài khoản học tập?","",["Dùng một mật khẩu chung","Chia sẻ mật khẩu","Bật xác thực hai bước","Tắt cập nhật"],"C","Xác thực hai bước bổ sung một lớp kiểm tra."]
        ];
        items.push(
            ["C053","Thuật toán","Cơ bản","Trắc nghiệm","Không có","Khi nào có thể dùng tìm kiếm nhị phân?","",["Dãy đã sắp xếp","Dãy trống","Dãy có hai số","Mọi dãy"],"A","Thuật toán dựa vào thứ tự của dãy."],
            ["C054","Python","Cơ bản","Trắc nghiệm","Python","Giá trị của len([1, 4, 9]) là bao nhiêu?","print(len([1, 4, 9]))",["2","3","4","9"],"B","Danh sách có ba phần tử."],
            ["C055","Mạng máy tính","Trung bình","Đúng / Sai","Không có","Đánh giá các nhận định về địa chỉ IP.","",["Thiết bị có địa chỉ mạng.","Tên miền luôn là địa chỉ IP.","Địa chỉ có thể thay đổi.","DNS không liên quan mạng."],["Đúng","Sai","Đúng","Sai"],"Tên và địa chỉ cần phân biệt."],
            ["C056","SQL","Trung bình","Trắc nghiệm","SQL","Mệnh đề WHERE có tác dụng gì?","SELECT * FROM hoc_sinh WHERE lop = 12;",["Đếm hàng","Lọc hàng","Xóa hàng","Đổi tên bảng"],"B","WHERE chọn các hàng đáp ứng điều kiện."],
            ["C057","An toàn thông tin","Cơ bản","Trắc nghiệm","Không có","Bạn nên làm gì khi nhận đường dẫn đáng ngờ?","",["Mở ngay","Xác minh nguồn gửi","Nhập mật khẩu","Chia sẻ vào nhóm"],"B","Xác minh nguồn trước khi mở liên kết."],
            ["C058","Thuật toán","Nâng cao","Trắc nghiệm","Không có","Độ phức tạp tìm kiếm nhị phân là gì?","",["O(n)","O(n²)","O(log n)","O(n log n)"],"C","Phạm vi tìm kiếm giảm một nửa mỗi bước."]
        );
        const questions=items.map(([id,topic,level,type,language,prompt,code,options,correct,explanation])=>({id,topic,level,type,language,prompt,code,options,correct,explanation}));
        return enrichBank({packs,exams,questions});
    }
    function read(){
        try { const saved=localStorage.getItem(storage); return saved ? enrichBank(JSON.parse(saved)) : fixtures(); }
        catch {return fixtures();}
    }
    let db=read();
    let s={pane:"packs",query:"",filter:"",form:null,modal:"",id:null,notice:"",bankQuery:"",selection:new Set()};
    const icon=name=>window.netIcons[name]||"";
    const esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);
    const pick=(value,current)=>value===current?" selected":"";
    const tag=(text,color="")=>`<span class="tag ${color}">${esc(text)}</span>`;
    const btn=(text,action,style="",glyph="",value="",extra="")=>`<button type="button" class="btn ${style}" data-action="${action}" ${value?`data-id="${esc(value)}"`:""} ${extra}>${glyph?icon(glyph):""}${text}</button>`;
    const info={
        packs:{name:"Gói luyện đề",singular:"gói",action:"Thêm gói",subtitle:"Quản lý quyền truy cập, thời hạn và các đề trong từng gói.",glyph:"FolderOpen"},
        exams:{name:"Đề luyện",singular:"đề",action:"Thêm đề",subtitle:"Xếp đề vào gói, đặt thời lượng và chọn câu từ ngân hàng.",glyph:"ClipboardList"},
        questions:{name:"Ngân hàng câu hỏi",singular:"câu hỏi",action:"Thêm câu hỏi",subtitle:"Tra cứu và biên tập câu theo chủ đề, dạng và mức độ.",glyph:"BookOpen"},
        activation:{name:"Mã kích hoạt",glyph:"KeyRound"}
    };
    const select=(name,items,current)=>`<select name="${name}">${items.map(i=>`${Array.isArray(i)?`<option value="${esc(i[0])}"${pick(i[0],current)}>${esc(i[1])}</option>`:`<option${pick(i,current)}>${esc(i)}</option>`}`).join("")}</select>`;
    const field=(label,control,wide=false)=>`<label class="admin-field ${wide?"wide":""}">${label}${control}</label>`;
    const input=(name,value="",opts="")=>`<input name="${name}" value="${esc(value)}" ${opts}>`;
    const formatDate=d=>d?d.split("-").reverse().join("/"):"Không giới hạn";
    function heading(title,desc,action=""){
        return `<header class="admin-heading"><div><h1>${title}</h1><p>${desc}</p></div>${action}</header>`;
    }
    function shell(body){
        const nav=Object.entries(info).map(([key,details])=>`<button data-action="pane" data-id="${key}" class="${key===s.pane?"on":""}" ${key===s.pane?'aria-current="page"':""}>${icon(details.glyph)}${details.name}</button>`).join("");
        return `<div class="admin-shell"><aside class="admin-rail"><div class="brand"><img src="assets/logo.png" alt="NET Study"></div><h2>QUẢN TRỊ PHÒNG LUYỆN</h2><nav class="admin-nav" aria-label="Điều hướng quản trị">${nav}</nav></aside>
          <main class="admin-main"><div class="admin-top"><span>Quản trị / ${info[s.pane].name}</span><a href="phong-luyen-de.html">Xem bản học viên ${icon("ExternalLink")}</a></div>
          ${s.notice?`<p class="admin-flash" role="status">${esc(s.notice)}</p>`:""}${body}</main></div>`;
    }
    const actions=(id,extra="")=>`<div class="actions">${extra}${btn("Sửa","edit","small","Pencil",id)}${btn("","delete","small icon-only outline","Trash2",id,'aria-label="Xóa" title="Xóa"')}</div>`;
    const table=(headers,rows,attr="")=>`<div class="table-wrap"><table class="table ${attr}"><thead><tr>${headers.map(h=>Array.isArray(h)?`<th class="${h[1]}">${h[0]}</th>`:`<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.join("")}</tbody></table></div><p class="table-foot">${rows.length} mục</p>`;
    const filterHit=(row,q)=>(Object.values(row).filter(v=>typeof v==="string").join(" ")).toLocaleLowerCase("vi").includes(q.toLocaleLowerCase("vi"));
    function adminRows(){
        if(s.pane==="questions")return bankRows();
        const list=db[s.pane].filter(r=>(s.pane!=="exams"||!s.pack||r.pack===s.pack)&&filterHit(r,s.query.trim())&&(!s.filter||(s.pane==="questions"?r.topic:r.status)===s.filter));
        if(!list.length)return `<p class="admin-empty">Không tìm thấy mục phù hợp.</p>`;
        if(s.pane==="packs")return table(["Mã gói","Tên gói",["Quyền truy cập","admin-mobile-hide"],["Thời hạn","hide-medium"],"Số đề","Trạng thái","Thao tác"],
          list.map(r=>`<tr data-row="${r.id}"><td class="id">${r.id}</td><td><h3>${esc(r.name)}</h3><div class="desc">${esc(r.description)}</div></td><td class="admin-mobile-hide">${esc(r.access)}</td>
            <td class="hide-medium">${formatDate(r.expires)}</td><td>${db.exams.filter(x=>x.pack===r.id).length}</td><td>${tag(r.status,r.status==="Đang mở"?"green":"")}</td><td>${actions(r.id,btn("Xem đề","view-pack","small ghost","ChevronRight",r.id))}</td></tr>`));
        if(s.pane==="exams")return table(["Mã đề","Tên đề",["Gói","admin-mobile-hide"],["Thời gian","hide-medium"],"Câu đã chọn","Trạng thái","Thao tác"],
          list.map(r=>`<tr data-row="${r.id}"><td class="id">${r.id}</td><td><h3>${esc(r.name)}</h3><div class="desc">${r.parts} phần · ${esc(r.level)}</div></td>
            <td class="admin-mobile-hide">${esc(db.packs.find(x=>x.id===r.pack)?.name)}</td><td class="hide-medium">${r.duration} phút</td><td>${r.questions.length} câu</td><td>${tag(r.status,r.status==="Đang mở"?"green":"")}</td><td>${actions(r.id)}</td></tr>`));
        return table(["Mã câu","Câu hỏi",["Chủ đề","admin-mobile-hide"],["Dạng câu","hide-medium"],["Mức độ","hide-medium"],"Thao tác"],
          list.map(r=>`<tr data-row="${r.id}"><td class="id">${r.id}</td><td><h3>${esc(r.prompt)}</h3><div class="desc">${r.code?esc(r.language)+" · Có đoạn mã":"Câu hỏi văn bản"}</div></td>
            <td class="admin-mobile-hide">${esc(r.topic)}</td><td class="hide-medium">${esc(r.type)}</td><td class="hide-medium">${esc(r.level)}</td><td>${actions(r.id,btn("Xem","peek","small ghost","Eye",r.id))}</td></tr>`),"admin-bank-list");
    }
    function listPage(){
        if(s.pane==="activation")return activationAdminPage();
        if(s.pane==="questions")return bankPage();
        const type=info[s.pane],options=s.pane==="questions"?topics:["Đang mở","Nháp","Đã đóng"];
        const chooser=select("filter",[["",s.pane==="questions"?"Mọi chủ đề":"Mọi trạng thái"],...options],s.filter);
        return `${heading(type.name,type.subtitle,btn(type.action,"new","primary","Plus"))}
          <section class="card"><div class="admin-controls"><label class="search">${icon("Search")}<input type="search" id="admin-search" placeholder="Tìm theo tên hoặc mã" aria-label="Tìm theo tên hoặc mã" value="${esc(s.query)}"></label>${chooser}</div>
          ${s.pane==="exams"&&s.pack?`<div class="history-context"><span>Đề trong <strong>${esc(db.packs.find(x=>x.id===s.pack)?.name)}</strong></span>${btn("Xem tất cả","clear-pack","small","List")}</div>`:""}<div id="admin-rows">${adminRows()}</div></section>`;
    }


    const defaults={
        packs:{name:"",access:"Theo gói",expires:"",status:"Nháp",description:""},
        exams:{name:"",pack:"",duration:90,parts:2,level:"Cơ bản",status:"Nháp",description:"",questions:[]},
        questions:{gradeBand:"Lớp 12",track:"Khoa học máy tính",reviewStatus:"Chờ duyệt",topic:"Python",level:"Cơ bản",type:"Trắc nghiệm",language:"Không có",prompt:"",code:"",options:["","","",""],correct:"A",explanation:""}
    };
    const desc=(name,value,rows=2,cls="")=>`<textarea class="${cls}" rows="${rows}" name="${name}">${esc(value)}</textarea>`;
    const cardHead=title=>`<div class="card-head"><h2>${title}</h2></div>`;
    const grid=body=>`<div class="admin-grid">${body}</div>`;
    function settingsForm(record){
        if(s.pane==="packs")return grid(
            field("Tên gói",input("name",record.name,"required"),true)+
            field("Quyền truy cập",select("access",["Theo gói","Miễn phí"],record.access))+
            field("Thời hạn",input("expires",record.expires,'type="date"'))+
            field("Trạng thái",select("status",["Nháp","Đang mở","Đã đóng"],record.status))+
            field("Mô tả",desc("description",record.description),true));
        if(s.pane==="exams")return grid(
            field("Tên đề",input("name",record.name,"required"),true)+
            field("Gói luyện",select("pack",db.packs.map(p=>[p.id,p.name]),record.pack))+
            field("Mức độ",select("level",levels,record.level))+
            field("Thời gian (phút)",input("duration",record.duration,'type="number" min="1" max="300" required'))+
            field("Số phần",input("parts",record.parts,'type="number" min="1" max="12" required'))+
            field("Trạng thái",select("status",["Nháp","Đang mở","Đã đóng"],record.status))+
            field("Mô tả",desc("description",record.description),true));
        return grid(
            field("Lớp",select("gradeBand",[["","Chưa phân loại"],...gradeBands],record.gradeBand))+
            field("Định hướng",select("track",[["","Chưa phân loại"],...tracks],record.track))+
            field("Trạng thái kiểm duyệt",select("reviewStatus",reviewStates,record.reviewStatus))+
            field("Chủ đề",select("topic",topics,record.topic))+
            field("Mức độ",select("level",levels,record.level))+
            field("Dạng câu",select("type",["Trắc nghiệm","Đúng / Sai"],record.type))+
            field("Ngôn ngữ code",select("language",["Không có","Python","SQL"],record.language))+
            field("Câu hỏi",`<textarea name="prompt" rows="2" required>${esc(record.prompt)}</textarea>`,true)+
            field("Đoạn mã",desc("code",record.code,4,"code-edit"),true));
    }
    function secondary(record){
        if(s.pane==="packs")return "";
        if(s.pane==="exams"){
            const selected=record.questions.map(id=>db.questions.find(q=>q.id===id)).filter(Boolean);
            return `<section class="card"><div class="card-head"><h2>Câu hỏi trong đề · ${selected.length}</h2>${btn("Chọn từ ngân hàng","open-bank","small outline","Plus")}</div>
              ${selected.length?`<ul class="question-selections">${selected.map(q=>`<li><span><strong>${q.id}</strong> · ${esc(q.prompt)}</span>${btn("","remove-question","small icon-only ghost","X",q.id,'aria-label="Bỏ câu khỏi đề"')}</li>`).join("")}</ul>`:
                    `<p class="admin-empty">Chưa có câu nào được chọn.</p>`}</section>`;
        }
        const tf=record.type==="Đúng / Sai";
        const opts=record.options.map((value,index)=>{
            const letter="ABCD"[index];
            return field(tf?`Nhận định ${letter.toLowerCase()}`:`Phương án ${letter}`,input("option"+index,value,"required"))+
              (tf?field(`Đáp án ${letter.toLowerCase()}`,select("check"+index,["Đúng","Sai"],record.correct[index])):"");
        }).join("");
        return `<section class="card">${cardHead("Phương án và lời giải")}${grid(opts+
             (tf?"":field("Đáp án đúng",select("correct",["A","B","C","D"],record.correct)))+
             field("Giải thích",desc("explanation",record.explanation,2),true))}</section>`;
    }
    function formPage(){
        const item=s.form.item,kind=info[s.pane],editing=Boolean(item.id),name=(editing?"Sửa ":"Thêm ")+kind.singular;
        const meta=s.pane==="questions"?`<dl><div><dt>Dạng</dt><dd>${esc(item.type)}</dd></div><div><dt>Chủ đề</dt><dd>${esc(item.topic)}</dd></div><div><dt>Đang dùng</dt><dd>${db.exams.filter(e=>e.questions.includes(item.id)).length} đề</dd></div></dl>
           ${item.code?`<pre class="admin-code-preview">${esc(item.code)}</pre>`:""}${btn("Xem thử câu hỏi","form-preview","small outline","Eye")}`:
             `<dl><div><dt>Trạng thái</dt><dd>${esc(item.status)}</dd></div>${s.pane==="packs"?`<div><dt>Đề trong gói</dt><dd>${db.exams.filter(e=>e.pack===item.id).length}</dd></div>`:
              `<div><dt>Số phần</dt><dd>${item.parts}</dd></div><div><dt>Thời gian</dt><dd>${item.duration} phút</dd></div><div><dt>Câu đã chọn</dt><dd>${item.questions.length}</dd></div>`}</dl>`;
        return `${heading(name,editing?`${item.id} · ${esc(item.name||item.topic)}`:"Điền thông tin để tạo bản ghi.",btn("Về danh sách","cancel","","ArrowLeft"))}
          <div class="admin-form-layout"><form class="admin-form stack" id="admin-edit">
            <section class="card">${cardHead("Thông tin")}${settingsForm(item)}</section>${secondary(item)}
            <div class="admin-form-footer">${btn("Hủy","cancel","")}<button type="submit" class="btn primary">${icon("Check")}Lưu ${kind.singular}</button></div></form>
            <aside class="card admin-aside"><h2>${s.pane==="questions"?"Xem nhanh":"Tóm tắt"}</h2>${meta}</aside></div>`;
    }
    function readForm(){
        const draft=s.form.item,form=document.querySelector("#admin-edit");
        if(!form)return;
        const fields=Object.fromEntries(new FormData(form));
        const known=s.pane==="packs"?["name","access","expires","status","description"]:
            s.pane==="exams"?["name","pack","duration","parts","level","status","description"]:
            ["gradeBand","track","reviewStatus","topic","level","type","language","prompt","code","explanation"];
        const prevType=draft.type;
        for(const key of known)draft[key]=(["duration","parts"].includes(key)?Number(fields[key]):String(fields[key]??"").trim());
        if(s.pane==="questions"){
            draft.options=[0,1,2,3].map(i=>String(fields["option"+i]??"").trim());
            if(draft.type==="Đúng / Sai")draft.correct=[0,1,2,3].map(i=>fields["check"+i]||"Đúng");
            else draft.correct=prevType===draft.type?(fields.correct||"A"):"A";
        }
    }
    function overlay(title,body,footer){
        return `<div class="overlay"><section class="dialog admin-dialog" role="dialog" aria-modal="true" aria-labelledby="admin-dialog-title">
            <div class="card-head"><h2 id="admin-dialog-title">${title}</h2>${btn("","close","small icon-only ghost","X","",'aria-label="Đóng"')}</div>
            ${body}<div class="actions">${footer}</div></section></div>`;
    }
    function bankOptions(){
        const found=db.questions.filter(q=>filterHit(q,s.bankQuery));
        return found.length?found.map(q=>`<label><input type="checkbox" data-bank="${q.id}" ${s.selection.has(q.id)?"checked":""}><span><strong>${q.id} · ${esc(q.topic)}</strong><br>${esc(q.prompt)}</span></label>`).join(""):"<p>Không tìm thấy câu phù hợp.</p>";
    }
    function activeDialog(){
        if(s.modal==="bank")return overlay("Chọn câu từ ngân hàng",
            `<p>Chọn các câu cần đưa vào đề đang chỉnh sửa.</p><label class="search"><input id="bank-search" type="search" placeholder="Tìm mã, nội dung hoặc chủ đề" value="${esc(s.bankQuery)}"></label><div id="bank-options" class="bank-options">${bankOptions()}</div>`,
            btn("Hủy","close")+btn("Áp dụng câu đã chọn","apply-bank","primary","Check"));
        if(s.modal==="peek"){
            const q=s.form? s.form.item : db.questions.find(x=>x.id===s.id);
            return overlay("Xem trước câu hỏi",`<p>${esc(q.prompt||"Chưa nhập nội dung.")}</p>${q.code?`<pre class="admin-code-preview">${esc(q.code)}</pre>`:""}
              <ol type="A">${q.options.map(x=>`<li>${esc(x||"Chưa nhập phương án.")}</li>`).join("")}</ol><p><strong>Đáp án</strong> · ${esc(Array.isArray(q.correct)?q.correct.join(" / "):q.correct)}</p>`,btn("Đóng","close","outline"));
        }
        if(s.modal==="delete"){
            const record=db[s.pane].find(x=>x.id===s.id),used=s.pane==="packs"?db.exams.filter(x=>x.pack===record.id).length:s.pane==="questions"?db.exams.filter(x=>x.questions.includes(record.id)).length:0;
            const kind=info[s.pane].singular;
            if(used)return overlay(`Chưa thể xóa ${kind}`,`<p><strong>${esc(record.name||record.id)}</strong> đang liên kết với ${used} đề. Gỡ liên kết trong các đề trước khi xóa.</p>`,btn("Đóng","close","primary"));
            return overlay(`Xóa ${kind}?`,`<p>Bạn sắp xóa <strong>${esc(record.name||record.id)}</strong> khỏi bản quản trị mẫu.</p>`,btn("Hủy","close")+btn("Xác nhận xóa","confirm-delete","primary","Trash2"));
        }
        return "";
    }


    function newActivationForm(){
        return {mode:"auto",value:"",kind:"practice-pack",rewards:[],error:""};
    }
    function activationAdminPage(){
        if(s.activationForm)return activationFormPage();
        const codes=activation.list();
        return `<section class="activation-admin">
            ${heading("Mã kích hoạt","Tạo một mã để cấp quyền cho nhiều nội dung cùng lúc.",btn("Tạo mã kích hoạt","activation-new","primary","Plus"))}
            ${s.createdCode?`<div class="activation-created" role="status"><div class="activation-emblem is-success">${icon("CircleCheck")}</div>
                <div><strong>Đã tạo mã kích hoạt</strong><code>${esc(s.createdCode.code)}</code><p>Gửi mã này để học viên mở ${s.createdCode.rewards.length} nội dung đã chọn.</p></div>
                ${btn("Sao chép mã","activation-copy","outline","",s.createdCode.code)}</div>`:""}
            <p id="activation-copy-status" class="activation-copy-status" role="status"></p>
            <section class="activation-card activation-code-list" aria-labelledby="activation-list-title">
                <div class="activation-list-heading"><h2 id="activation-list-title">Mã đã tạo</h2><span>${codes.length} mã</span></div>
                <ul>${codes.map(item=>`<li class="activation-code-row">
                    <div><code data-copy-value="${esc(item.code)}">${esc(item.code)}</code>
                        <ul class="activation-code-items">${item.rewards.map(reward=>`<li>${esc(activation.label(reward))}</li>`).join("")}</ul></div>
                    <span class="activation-state ${item.usedAt?"used":""}">${item.usedAt?"Đã dùng":"Chưa dùng"}</span>
                    ${btn("Sao chép mã","activation-copy","small","",item.code)}
                </li>`).join("")}</ul>
            </section></section>`;
    }
    function activationFormPage(){
        const form=s.activationForm;
        const selected=id=>form.rewards.some(reward=>reward.kind===form.kind&&reward.id===id);
        const resources=activation.kinds[form.kind].resources;
        const tabs=Object.entries(activation.kinds).map(([kind,details])=>
            btn(details.label,"activation-kind",`activation-tab ${form.kind===kind?"selected":""}`,"",kind,`aria-pressed="${form.kind===kind}"`)).join("");
        return `<section class="activation-admin">
            ${btn("Quay lại danh sách mã","activation-cancel","ghost activation-back","ArrowLeft")}
            ${heading("Tạo mã kích hoạt","Chọn nội dung mà học viên sẽ mở khi nhập mã.")}
            <form id="activation-create" class="activation-grid">
                <div class="activation-admin-fields">
                    <section class="activation-card" aria-label="Cách tạo mã">
                        <h2>Cách tạo mã</h2>
                        <fieldset class="activation-mode" aria-label="Cách tạo mã kích hoạt">
                            ${[["auto","Tự sinh mã","Hệ thống sinh mã khi bạn lưu."],["manual","Tự đặt mã","Đặt mã theo tên đợt học hoặc nhóm."]].map(([key,title,detail])=>`<label>
                                <input type="radio" name="activation-mode" value="${key}" ${form.mode===key?"checked":""}>
                                <span><strong>${title}</strong><small>${detail}</small></span></label>`).join("")}
                        </fieldset>
                        ${form.mode==="manual"?`<div class="activation-form activation-manual"><label for="activation-manual-code">Mã tự đặt</label>
                            <input id="activation-manual-code" class="activation-code" name="manual-code" required maxlength="32" autocomplete="off"
                                spellcheck="false" autocapitalize="characters" placeholder="Ví dụ: TIN12-THANG4" value="${esc(form.value)}" aria-describedby="activation-format">
                            <p id="activation-format" class="activation-help">Dùng 4–32 ký tự gồm chữ cái, số và dấu gạch nối.</p></div>`:""}
                    </section>
                    <section class="activation-card" aria-label="Nội dung được mở">
                        <h2>Nội dung được mở</h2>
                        <div class="activation-tabs" role="group" aria-label="Loại nội dung">${tabs}</div>
                        ${resources.length?`<div class="activation-option-list">${resources.map(resource=>`<label>
                            <input type="checkbox" name="activation-reward" value="${resource.id}" ${selected(resource.id)?"checked":""}>
                            <span><strong>${esc(resource.name)}</strong><small>${esc(resource.description)}</small></span></label>`).join("")}</div>`:
                            `<div class="activation-empty">${icon("BookOpen")}<div><strong>Chưa có khóa học để cấp quyền</strong><p>Khóa học sẽ xuất hiện ở đây khi được thêm vào hệ thống.</p></div></div>`}
                    </section>
                </div>
                <aside class="activation-aside activation-summary">
                    <h2>Nội dung đã chọn</h2>
                    <div id="activation-selection" aria-live="polite">${activationSelection()}</div>
                    ${form.error?`<p class="activation-error" role="alert">${icon("CircleAlert")}${esc(form.error)}</p>`:""}
                    <button type="submit" class="btn primary activation-submit">${icon("Plus")} Tạo mã kích hoạt</button>
                    ${btn("Hủy","activation-cancel","ghost")}
                </aside>
            </form>
        </section>`;
    }
    function activationSelection(){
        const {rewards}=s.activationForm;
        if(!rewards.length)return '<p>Chọn các gói sẽ mở bằng mã này.</p>';
        const count=rewards.length;
        return `<p>Mã này sẽ mở <strong>${count} nội dung</strong>.</p>
            <ul>${rewards.map(reward=>`<li>${icon("Check")}${esc(activation.label(reward))}</li>`).join("")}</ul>`;
    }
    async function copyActivationCode(code){
        const status=node.querySelector("#activation-copy-status");
        try{
            await navigator.clipboard.writeText(code);
            status.textContent="Đã sao chép mã "+code+".";
        }catch{
            const item=node.querySelector(`[data-copy-value="${CSS.escape(code)}"]`);
            if(!item)return;
            const range=document.createRange();
            range.selectNodeContents(item);
            const selection=window.getSelection();
            selection.removeAllRanges();
            selection.addRange(range);
            status.textContent="Đã chọn mã "+code+". Bấm Ctrl + C để sao chép.";
        }
    }

    function render(){
        node.innerHTML=shell(s.form?formPage():listPage())+activeDialog();
    }
    function persist(){
        try {localStorage.setItem(storage,JSON.stringify(db));} catch {}
    }
    const byId=(id)=>db[s.pane].find(x=>x.id===id);
    function nextId(){
        const first={packs:"G",exams:"D",questions:"C"}[s.pane];
        const max=Math.max(0,...db[s.pane].map(x=>Number(x.id.slice(1))));
        return first+String(max+1).padStart(first==="C"?3:2,"0");
    }
    function edit(id){
        const item=id?structuredClone(byId(id)):structuredClone(defaults[s.pane]);
        if(s.pane==="exams"&&!item.pack)item.pack=s.pack||db.packs[0]?.id||"";
        s.form={item};
        s.notice="";
    }
    function action(key,id){
        switch(key){
            case "pane":
                Object.assign(s,{pane:id,query:"",filter:"",pack:"",form:null,modal:"",notice:"",activationForm:null,createdCode:null});
                {
                    const url=new URL(location.href);
                    url.hash=id==="activation"?"ma-kich-hoat":"";
                    history.replaceState(null,"",url.href);
                }
                break;
            case "activation-new":
                s.activationForm=newActivationForm();
                s.createdCode=null;
                break;
            case "activation-cancel":
                s.activationForm=null;
                break;
            case "activation-kind":
                s.activationForm.kind=id;
                break;
            case "activation-copy":
                copyActivationCode(id);
                return;
            case "new":edit();break;
            case "edit":edit(id);break;
            case "cancel":Object.assign(s,{form:null,modal:"",notice:""});break;
            case "view-pack":
                Object.assign(s,{pane:"exams",pack:id,form:null,query:"",filter:"",notice:""});
                break;
            case "clear-pack":s.pack="";break;
            case "bank-page":bankState().page=Number(id);break;
            case "clear-bank-filters":Object.assign(bankState(),{filters:{},page:1,missingOnly:false});s.query="";break;
            case "clear-selection":bankState().selected.clear();break;
            case "bank-pending":Object.assign(bankState(),{filters:{reviewStatus:"Chờ duyệt"},page:1,missingOnly:false});s.query="";break;
            case "bank-missing":Object.assign(bankState(),{filters:{},page:1,missingOnly:true});s.query="";break;
            case "approve-bank":{
                const view=bankState();let approved=0,skipped=0;
                for(const q of db.questions.filter(x=>view.selected.has(x.id))){
                    if(incomplete(q)){skipped++;continue;}
                    q.reviewStatus="Đã duyệt";q.updatedAt=new Date().toISOString();approved++;
                }
                view.selected.clear();
                s.notice="Đã duyệt "+approved+" câu."+(skipped?" "+skipped+" câu còn thiếu phân loại.":"");
                persist();break;
            }
            case "delete":Object.assign(s,{modal:"delete",id,notice:""});break;
            case "confirm-delete":{
                const used=s.pane==="packs"?db.exams.some(x=>x.pack===s.id):s.pane==="questions"?db.exams.some(x=>x.questions.includes(s.id)):false;
                if(used)return;
                db[s.pane]=db[s.pane].filter(x=>x.id!==s.id);
                if(s.pane==="questions")bankState().selected.delete(s.id);
                s.modal="";
                s.notice="Đã xóa "+info[s.pane].singular+".";
                persist();
                break;
            }
            case "peek":Object.assign(s,{modal:"peek",id});break;
            case "form-preview":readForm();s.modal="peek";break;
            case "close":s.modal="";break;
            case "open-bank":
                readForm();
                Object.assign(s,{modal:"bank",bankQuery:"",selection:new Set(s.form.item.questions)});
                break;
            case "apply-bank":s.form.item.questions=[...s.selection];s.modal="";break;
            case "remove-question":
                readForm();
                s.form.item.questions=s.form.item.questions.filter(x=>x!==id);
                break;
        }
        render();
    }
    node.addEventListener("click",event=>{
        const el=event.target.closest("button[data-action]");
        if(el&&!el.disabled)action(el.dataset.action,el.dataset.id);
    });
    node.addEventListener("input",event=>{
        const target=event.target;
        if(target.name==="manual-code"&&s.activationForm)s.activationForm.value=target.value;
        if(target.id==="admin-search"){
            s.query=target.value;
            if(s.pane==="questions")bankState().page=1;
            document.querySelector("#admin-rows").innerHTML=adminRows();
        }
        if(target.id==="bank-search"){
            s.bankQuery=target.value;
            document.querySelector("#bank-options").innerHTML=bankOptions();
        }
    });
    node.addEventListener("change",event=>{
        const target=event.target;
        if(target.name==="activation-mode"&&s.activationForm){
            s.activationForm.mode=target.value;
            s.activationForm.error="";
            render();
            node.querySelector(target.value==="manual"?"#activation-manual-code":'[name="activation-mode"]:checked').focus();
            return;
        }
        if(target.name==="activation-reward"&&s.activationForm){
            const form=s.activationForm;
            if(target.checked)form.rewards.push({kind:form.kind,id:target.value});
            else form.rewards=form.rewards.filter(reward=>reward.kind!==form.kind||reward.id!==target.value);
            node.querySelector("#activation-selection").innerHTML=activationSelection();
            return;
        }
        if(target.name==="filter"){s.filter=target.value;render();}
        if(target.name?.startsWith("bank-")){
            const view=bankState();view.filters[target.name.slice(5)]=target.value;view.page=1;view.missingOnly=false;render();
        }
        if(target.matches("[data-q-select]")){
            const selected=bankState().selected,id=target.dataset.qSelect;
            if(target.checked)selected.add(id);else selected.delete(id);
            document.querySelector("#admin-rows").innerHTML=bankRows();
        }
        if(target.matches("[data-check-page]")){
            const {view,rows}=bankPageInfo();
            for(const q of rows){if(target.checked)view.selected.add(q.id);else view.selected.delete(q.id);}
            document.querySelector("#admin-rows").innerHTML=bankRows();
        }
        if(target.name==="type"&&s.form){readForm();render();}
        if(target.dataset.bank){
            if(target.checked)s.selection.add(target.dataset.bank);
            else s.selection.delete(target.dataset.bank);
        }
    });
    node.addEventListener("submit",event=>{
        if(event.target.id==="activation-create"){
            event.preventDefault();
            const result=activation.create(s.activationForm);
            if(result.error)s.activationForm.error=result.error;
            else{
                s.createdCode=result.entry;
                s.activationForm=null;
            }
            render();
            const focus=node.querySelector(result.error?"#activation-manual-code, [name=activation-reward]":'.activation-created button');
            focus?.focus({preventScroll:true});
            if(!result.error)window.scrollTo(0,0);
            return;
        }
        if(event.target.id!=="admin-edit")return;
        event.preventDefault();
        readForm();
        const item=s.form.item;
        if(s.pane==="exams"&&(!item.pack||(item.status==="Đang mở"&&!item.questions.length))){
            s.notice="Chọn gói luyện và ít nhất một câu hỏi trước khi mở đề.";
            render();return;
        }
        if(s.pane==="questions"){
            if(item.reviewStatus==="Đã duyệt"&&incomplete(item)){s.notice="Bổ sung lớp, chủ đề và định hướng trước khi duyệt.";render();return;}
            item.updatedAt=new Date().toISOString();
        }
        if(!item.id)item.id=nextId();
        const index=db[s.pane].findIndex(x=>x.id===item.id);
        if(index<0)db[s.pane].push(item);
        else db[s.pane][index]=item;
        s.form=null;
        s.notice="Đã lưu "+info[s.pane].singular+".";
        persist();
        render();
    });
    document.addEventListener("keydown",event=>{if(event.key==="Escape"&&s.modal)action("close");});
    window.addEventListener("storage",event=>{
        if(event.key===activation.storageKey&&s.pane==="activation"&&!s.activationForm)render();
    });
    window.adminPreview=(name)=>{
        if(!name){
            if(location.hash==="#ma-kich-hoat")s.pane="activation";
            render();return;
        }
        db=fixtures();
        s={pane:"packs",query:"",filter:"",pack:"",form:null,modal:"",id:null,notice:"",bankQuery:"",selection:new Set()};
        if(name.startsWith("exam"))s.pane="exams";
        if(name.startsWith("bank"))s.pane="questions";
        if(name.startsWith("activation")){
            s.pane="activation";
            if(["activation-new","activation-manual","activation-course"].includes(name)){
                s.activationForm=newActivationForm();
                s.activationForm.rewards=[...activation.demoRewards];
                if(name==="activation-manual")Object.assign(s.activationForm,{mode:"manual",value:"TIN12-THANG4"});
                if(name==="activation-course")s.activationForm.kind="course";
            }
            if(name==="activation-created")s.createdCode={code:activation.demoCode,rewards:activation.demoRewards};
            render();return;
        }
        if(name.endsWith("-new"))edit();
        if(name==="pack-edit")edit("G01");
        if(name==="pack-delete")Object.assign(s,{id:"G04",modal:"delete"});
        if(name==="exam-edit"||name==="exam-attach")edit("D01");
        if(name==="exam-attach"){s.modal="bank";s.selection=new Set(s.form.item.questions);}
        if(name==="exam-delete")Object.assign(s,{id:"D03",modal:"delete"});
        if(name==="bank-edit")edit("C012");
        if(name==="bank-tf")edit("C041");
        if(name==="bank-delete")Object.assign(s,{id:"C047",modal:"delete"});
        if(name==="bank-selected"){bankState().selected=new Set(["C018","C026"]);}
        if(name==="bank-filtered"){bankState().filters={reviewStatus:"Chờ duyệt"};}
        if(name==="bank-preview")Object.assign(s,{id:"C026",modal:"peek"});
        render();
    };
    window.adminPreview(new URLSearchParams(location.search).get("man"));

})();


