export interface Chapter {
  id: number;
  title: string;
  titleVi: string;
  clo: string[];
  sessions: string;
  sections: Section[];
  color: string;
}

export interface Section {
  id: string;
  title: string;
  description: string;
}

export const chapters: Chapter[] = [
  {
    id: 1,
    title: "Computer Organization",
    titleVi: "Tổ chức máy tính",
    clo: ["CLO1"],
    sessions: "1-7",
    color: "from-pink-400 to-rose-500",
    sections: [
      { id: "1.1", title: "Von Neumann Model", description: "Mô hình Von Neumann và kiến trúc máy tính cơ bản" },
      { id: "1.2", title: "Computer Generations", description: "Các thế hệ máy tính từ thế hệ đầu tiên đến hiện đại" },
      { id: "1.3", title: "Subsystems and Roles", description: "Các hệ thống con và vai trò của chúng" },
      { id: "1.4", title: "Central Processing Unit", description: "Bộ xử lý trung tâm - CPU" },
      { id: "1.5", title: "Memory: Main Memory", description: "Bộ nhớ chính và phân cấp bộ nhớ" },
      { id: "1.6", title: "Input/Output Subsystems", description: "Hệ thống nhập/xuất" },
      { id: "1.7", title: "Different Architectures", description: "Các kiến trúc máy tính khác nhau" },
    ],
  },
  {
    id: 2,
    title: "Numbering Systems",
    titleVi: "Hệ thống số",
    clo: ["CLO2"],
    sessions: "8-11",
    color: "from-purple-400 to-violet-500",
    sections: [
      { id: "2.1", title: "Introduction & Positional Number Systems", description: "Giới thiệu hệ thống số vị trí" },
      { id: "2.2", title: "Conversion", description: "Chuyển đổi giữa các hệ cơ số (nhị phân, bát phân, thập lục phân)" },
    ],
  },
  {
    id: 3,
    title: "Data Storage & Operations",
    titleVi: "Lưu trữ dữ liệu & Phép toán",
    clo: ["CLO3"],
    sessions: "13-16",
    color: "from-blue-400 to-cyan-500",
    sections: [
      { id: "3.1", title: "Storing Numbers", description: "Lưu trữ số trong máy tính" },
      { id: "3.2", title: "Storing Text, Media, Image, Video", description: "Lưu trữ văn bản, hình ảnh, âm thanh, video" },
      { id: "3.3", title: "Logic Operations", description: "Phép toán logic ở mức bit và mức pattern" },
      { id: "3.4", title: "Shift & Arithmetic Operations", description: "Phép dịch bit và phép toán số học" },
    ],
  },
  {
    id: 4,
    title: "Computer Networks & Internet",
    titleVi: "Mạng máy tính & Internet",
    clo: ["CLO4"],
    sessions: "17-18",
    color: "from-teal-400 to-emerald-500",
    sections: [
      { id: "4.1", title: "Overview: LAN & WAN, TCP/IP", description: "Tổng quan mạng LAN, WAN và giao thức TCP/IP" },
      { id: "4.2", title: "Layers in Networking", description: "Các tầng trong mô hình mạng" },
    ],
  },
  {
    id: 5,
    title: "Operating System",
    titleVi: "Hệ điều hành",
    clo: ["CLO5"],
    sessions: "20-23",
    color: "from-orange-400 to-amber-500",
    sections: [
      { id: "5.1", title: "Introduction & Evolution", description: "Giới thiệu và lịch sử phát triển hệ điều hành" },
      { id: "5.2", title: "UI & Memory Manager", description: "Giao diện người dùng và quản lý bộ nhớ" },
      { id: "5.3", title: "File Manager", description: "Quản lý tập tin" },
      { id: "5.4", title: "Device Manager", description: "Quản lý thiết bị" },
    ],
  },
  {
    id: 6,
    title: "Algorithms",
    titleVi: "Thuật toán",
    clo: ["CLO6"],
    sessions: "24-27",
    color: "from-lime-400 to-green-500",
    sections: [
      { id: "6.1", title: "Concepts: Input, Output, Processing", description: "Khái niệm: đầu vào, đầu ra, xử lý" },
      { id: "6.2", title: "Three Basic Constructs", description: "Ba cấu trúc cơ bản: tuần tự, rẽ nhánh, lặp" },
      { id: "6.3", title: "Algorithm Representation", description: "Biểu diễn thuật toán: UML, pseudocode" },
      { id: "6.4", title: "Search Algorithms", description: "Thuật toán tìm kiếm: tuyến tính, nhị phân" },
    ],
  },
  {
    id: 7,
    title: "Programming",
    titleVi: "Lập trình",
    clo: ["CLO7"],
    sessions: "31-34",
    color: "from-indigo-400 to-blue-500",
    sections: [
      { id: "7.1", title: "Translation", description: "Dịch ngôn ngữ: biên dịch và thông dịch" },
      { id: "7.2", title: "Programming Paradigms", description: "Các mô hình lập trình" },
    ],
  },
  {
    id: 8,
    title: "Software Engineering",
    titleVi: "Kỹ thuật phần mềm",
    clo: ["CLO8"],
    sessions: "35-38",
    color: "from-fuchsia-400 to-pink-500",
    sections: [
      { id: "8.1", title: "Software Lifecycle", description: "Vòng đời phát triển phần mềm" },
      { id: "8.2", title: "Analysis Phase", description: "Giai đoạn phân tích" },
      { id: "8.3", title: "Design Phase", description: "Giai đoạn thiết kế" },
      { id: "8.4", title: "Implementation Phase", description: "Giai đoạn triển khai" },
      { id: "8.5", title: "Testing Phase", description: "Giai đoạn kiểm thử" },
    ],
  },
  {
    id: 9,
    title: "Data Structures",
    titleVi: "Cấu trúc dữ liệu",
    clo: ["CLO9"],
    sessions: "39-41",
    color: "from-rose-400 to-red-500",
    sections: [
      { id: "9.1", title: "Arrays", description: "Mảng" },
      { id: "9.2", title: "Records", description: "Bản ghi" },
      { id: "9.3", title: "Linked List", description: "Danh sách liên kết" },
      { id: "9.4", title: "Stack, Queue, Tree, Graph", description: "Ngăn xếp, hàng đợi, cây, đồ thị" },
    ],
  },
  {
    id: 10,
    title: "File Structure",
    titleVi: "Cấu trúc tập tin",
    clo: ["CLO10"],
    sessions: "43-44",
    color: "from-sky-400 to-blue-500",
    sections: [
      { id: "10.1", title: "Text vs Binary", description: "Tập tin văn bản và tập tin nhị phân" },
      { id: "10.2", title: "Access Methods", description: "Phương thức truy cập tập tin" },
    ],
  },
  {
    id: 11,
    title: "Database",
    titleVi: "Cơ sở dữ liệu",
    clo: ["CLO11"],
    sessions: "45-49",
    color: "from-violet-400 to-purple-500",
    sections: [
      { id: "11.1", title: "Introduction", description: "Giới thiệu cơ sở dữ liệu" },
      { id: "11.2", title: "Database Architecture", description: "Kiến trúc cơ sở dữ liệu" },
      { id: "11.3", title: "Database Model", description: "Mô hình cơ sở dữ liệu" },
      { id: "11.4", title: "Relational Database Model", description: "Mô hình cơ sở dữ liệu quan hệ" },
      { id: "11.5", title: "Database Design", description: "Thiết kế cơ sở dữ liệu" },
    ],
  },
  {
    id: 12,
    title: "Security & Ethics",
    titleVi: "Bảo mật & Đạo đức",
    clo: ["CLO12"],
    sessions: "50-53",
    color: "from-emerald-400 to-teal-500",
    sections: [
      { id: "12.1", title: "Introduction & Confidentiality", description: "Giới thiệu và tính bảo mật" },
      { id: "12.2", title: "Ethical Principles", description: "Nguyên tắc đạo đức" },
      { id: "12.3", title: "Privacy", description: "Quyền riêng tư" },
      { id: "12.4", title: "Hackers", description: "Hacker và các mối đe dọa" },
    ],
  },
  {
    id: 13,
    title: "Artificial Intelligence",
    titleVi: "Trí tuệ nhân tạo",
    clo: ["CLO13"],
    sessions: "54-56",
    color: "from-amber-400 to-orange-500",
    sections: [
      { id: "13.1", title: "Introduction to AI", description: "Giới thiệu trí tuệ nhân tạo" },
      { id: "13.2", title: "AI For Everyone (Coursera)", description: "Khóa học AI For Everyone trên Coursera" },
    ],
  },
];
