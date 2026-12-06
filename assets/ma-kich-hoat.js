(() => {
    const storageKey = "net-study-activation-v4";
    const kinds = {
        "practice-pack": { label: "Gói luyện đề", resources: [
            { id: "G01", name: "Gói luyện tổng hợp", description: "Ôn nhiều chủ đề Tin học trong một đề." },
            { id: "G02", name: "Gói luyện theo chuyên đề", description: "Luyện Python, mạng máy tính và cơ sở dữ liệu." },
            { id: "G05", name: "Gói luyện nâng cao", description: "Rèn kỹ năng phân tích thuật toán và dữ liệu." },
            { id: "G07", name: "Gói luyện đọc code", description: "Đọc và phân tích các đoạn mã Python và SQL." }
        ] },
        course: { label: "Khóa học", resources: [] }
    };

    // Mỗi quyền gồm loại nội dung và ID ổn định, để mã có thể mở nhiều loại nội dung.
    const demoCode = "NET-LUYEN";
    const demoRewards = ["G05", "G07"].map(id => ({ kind: "practice-pack", id }));
    let memory = [{ code: demoCode, rewards: demoRewards, usedAt: null }];

    const normalize = value => String(value ?? "").trim().toUpperCase();
    const resolve = ({ kind, id }) => kinds[kind]?.resources?.find(item => item.id === id);
    const label = reward => resolve(reward)?.name ?? reward.id;

    function read() {
        try {
            const saved = localStorage.getItem(storageKey);
            if (saved) return JSON.parse(saved);
        } catch {}
        return memory;
    }

    function save(codes) {
        try {
            localStorage.setItem(storageKey, JSON.stringify(codes));
            memory = codes;
            return true;
        } catch {
            return false;
        }
    }

    function generateCode(codes) {
        let code;
        do {
            const bytes = crypto.getRandomValues(new Uint8Array(4));
            code = "NET-" + Array.from(bytes, value => value.toString(16).padStart(2, "0")).join("").toUpperCase();
        } while (codes.some(item => item.code === code));
        return code;
    }

    function create({ mode, value, rewards }) {
        const selected = new Map(rewards.filter(resolve).map(reward => [reward.kind + "/" + reward.id, reward]));
        if (!selected.size) return { error: "Chọn ít nhất một nội dung để mở khóa." };
        const codes = read();
        const code = mode === "manual" ? normalize(value) : generateCode(codes);
        if (!/^(?=.{4,32}$)[A-Z0-9]+(?:-[A-Z0-9]+)*$/.test(code)) {
            return { error: "Mã cần có 4–32 ký tự. Dùng chữ cái, số và dấu gạch nối giữa các nhóm." };
        }
        if (codes.some(item => item.code === code)) return { error: "Mã này đã tồn tại. Bạn hãy đặt mã khác." };
        const entry = { code, rewards: [...selected.values()], usedAt: null };
        if (!save([entry, ...codes])) return { error: "Trình duyệt chưa lưu được mã. Hãy mở cả hai bản trong cùng một trình duyệt có cho phép lưu dữ liệu." };
        return { entry };
    }

    function redeem(value) {
        const codes = read();
        const entry = codes.find(item => item.code === normalize(value));
        if (!entry) return { error: "Mã kích hoạt không hợp lệ. Kiểm tra lại mã bạn nhận được rồi thử lại." };
        if (entry.usedAt) return { error: "Mã này đã được sử dụng. Bạn có thể xem các gói đã mở trong Phòng luyện đề." };
        const used = { ...entry, usedAt: new Date().toISOString() };
        if (!save(codes.map(item => item === entry ? used : item))) {
            return { error: "Chưa lưu được quyền truy cập. Hãy bật lưu dữ liệu trong trình duyệt rồi thử lại." };
        }
        return { entry: used };
    }

    function grantedIds(kind) {
        return read().filter(item => item.usedAt).flatMap(item =>
            item.rewards.filter(reward => reward.kind === kind).map(reward => reward.id));
    }

    window.netActivation = { kinds, storageKey, normalize, label, list: read, create, redeem, grantedIds, demoCode, demoRewards };
})();