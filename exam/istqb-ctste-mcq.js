// ISTQB Certified Tester Security Test Engineer (CT-STE) practice question bank for the Mixed Mock Exam's MCQ mode.
//
// These are 100% ORIGINAL practice items written for this course, NOT real exam questions
// and never copied from ISTQB sample exams.
// Reference syllabus: ISTQB CT-STE Syllabus v1.0.1 (2025-01-31) and Exam Structure Tables v1.21.
//
// `domain` is the CT-STE syllabus chapter (1-9). `objective` is the official Learning Objective ID
// (e.g. 'STE-1.1.1'). Contains 40 items (30 single-select with 4 choices, 10 multi-select "Select TWO"
// with 5 choices), weighted by the official CT-STE chapter distribution (6, 7, 5, 4, 4, 4, 4, 3, 3).
// Shape and rules are enforced by tests/test-mcq-exam.mjs via McqLogic.validateBank().

window.MCQ_BANKS = window.MCQ_BANKS || {};
window.MCQ_BANKS['istqb-ctste'] = {
  id: 'istqb-ctste',
  title: 'ISTQB Security Test Engineer (CT-STE) — ข้อสอบ MCQ',
  defaultCount: 40,
  defaultMinutes: 75,
  domains: {
    1: { name: 'Security Paradigms', weight: 6 },
    2: { name: 'Security Test Techniques', weight: 7 },
    3: { name: 'The Security Test Process', weight: 5 },
    4: { name: 'Security Testing Standards and Best Practices', weight: 4 },
    5: { name: 'Adjusting Security Testing to the Organizational Context', weight: 4 },
    6: { name: 'Adjusting Security Testing to Software Development Lifecycle Models', weight: 4 },
    7: { name: 'Security Testing as Part of an Information Security Management System (ISMS)', weight: 4 },
    8: { name: 'Reporting Security Test Results', weight: 3 },
    9: { name: 'Security Testing Tools', weight: 3 },
  },
  questions: [
    // ===== Chapter 1: Security Paradigms (6 Qs: 5 K2, 1 K3) =====
    {
      id: 'ste-1-01', domain: 1, objective: 'STE-1.1.1', type: 'single',
      stem: 'ความสัมพันธ์ระหว่างระดับความปลอดภัยของ Asset กับระดับการป้องกัน (Protection Level) คือข้อใด?',
      choices: [
        'ระดับการป้องกันต้องสอดคล้องกับมูลค่าและความอ่อนไหวของ Asset ไม่ใช่สูงสุดทุกจุด',
        'ทุก Asset ในองค์กรต้องได้รับการป้องกันระดับสูงสุดเท่ากันทั้งหมดโดยไม่คำนึงถึงต้นทุน',
        'ระดับการป้องกันขึ้นอยู่กับขนาดไฟล์ของ Asset มากกว่าผลกระทบทางธุรกิจหากถูกโจมตี',
        'Asset ที่จัดเก็บในเครือข่ายภายในองค์กรไม่จำเป็นต้องกำหนดระดับการป้องกันใด ๆ ทั้งสิ้น',
      ],
      answer: [0],
      explanation: 'STE-1.1.1 (K2): การป้องกันควรสมดุลกับระดับความสำคัญของ Asset (proportional protection) เพื่อใช้งบประมาณและแรงงานทดสอบอย่างคุ้มค่า',
    },
    {
      id: 'ste-1-02', domain: 1, objective: 'STE-1.1.2', type: 'single',
      stem: 'Information Sensitivity (ความอ่อนไหวของข้อมูล) ส่งผลต่อการออกแบบ Security Testing อย่างไร?',
      choices: [
        'ข้อมูลอ่อนไหวสูงต้องทดสอบอย่างเข้มข้นทั้งขณะจัดเก็บและขณะส่งผ่านข้อมูล',
        'ข้อมูลที่อ่อนไหวสูงสามารถใช้ข้อมูลลูกค้าจริงมาทดสอบบนเครื่องพัฒนาได้โดยไม่ต้องปิดบัง',
        'ข้อมูลที่อ่อนไหวต่ำต้องถูกทดสอบด้วยเทคนิค penetration test ก่อนข้อมูลที่เป็นความลับเสมอ',
        'ความอ่อนไหวของข้อมูลมีผลเฉพาะการตั้งชื่อตารางฐานข้อมูล ไม่เกี่ยวกับแผนการทดสอบ',
      ],
      answer: [0],
      explanation: 'STE-1.1.2 (K2): ยิ่งข้อมูลมีความอ่อนไหวสูง (เช่น PII, ข้อมูลการเงิน, secrets) ยิ่งต้องเพิ่มความเข้มงวดของ test depth, test data protection และ access control verification',
    },
    {
      id: 'ste-1-03', domain: 1, objective: 'STE-1.2.1', type: 'single',
      stem: 'บทบาทของ Security Testing ในบริบทของ Security Audit คือข้อใด?',
      choices: [
        'ให้หลักฐานเชิงประจักษ์ว่า controls ทำงานจริงตามนโยบายและมาตรฐานที่กำหนด',
        'ใช้แทนที่การสัมภาษณ์ผู้บริหารและการตรวจเอกสารนโยบายทั้งหมดในกระบวนการ audit',
        'ทำหน้าที่ลงโทษทางวินัยแก่พนักงานที่เขียนโค้ดไม่ผ่านเกณฑ์ความปลอดภัยในระหว่าง audit',
        'เป็นกิจกรรมที่ทำเฉพาะหลังการ audit ล้มเหลวแล้วเท่านั้นเพื่อแก้ไขรายงานย้อนหลัง',
      ],
      answer: [0],
      explanation: 'STE-1.2.1 (K2): Security audit ตรวจทั้งเอกสารและการปฏิบัติจริง โดย security testing มอบหลักฐานทางเทคนิคว่า controls มีประสิทธิผลจริง',
    },
    {
      id: 'ste-1-04', domain: 1, objective: 'STE-1.3.1', type: 'multi',
      stem: 'ข้อใดสะท้อนหลักการพื้นฐานของสถาปัตยกรรม Zero Trust ได้ถูกต้อง (เลือก 2 ข้อ)',
      choices: [
        'ไม่เชื่อใจคำขอใด ๆ โดยอัตโนมัติ แม้มาจากภายในเครือข่ายองค์กรหรือ VPN (Never trust, always verify)',
        'ให้สิทธิ์เข้าถึงแบบน้อยที่สุด (Least Privilege) และตรวจสอบสิทธิ์ทุกครั้งต่อทรัพยากร',
        'เมื่อผู้ใช้ผ่านการล็อกอินเข้าเครือข่ายภายในแล้วให้เข้าถึงทุกบริการได้โดยไม่ต้องตรวจซ้ำ',
        'พึ่งพา firewall รอบนอกเพียงชั้นเดียวและยกเลิกการยืนยันตัวตนระหว่าง microservice',
        'ปิดการบันทึก log ภายในเครือข่ายเพื่อลดภาระการตรวจสอบทราฟฟิกของระบบภายใน',
      ],
      answer: [0, 1],
      explanation: 'STE-1.3.1 (K2): Zero Trust ยึดหลัก "Never trust, always verify", least privilege และ micro-segmentation โดยไม่ถือว่าทราฟฟิกภายในเครือข่ายปลอดภัยโดยปริยาย',
    },
    {
      id: 'ste-1-05', domain: 1, objective: 'STE-1.3.2', type: 'single',
      stem: 'ระบบ Microservices ใช้แนวคิด Zero Trust ในการสื่อสารระหว่าง API Gateway และ Order Service หากต้องประยุกต์ Zero Trust ในการทดสอบ ควรตรวจกรณีใด?',
      choices: [
        'ยิงคำขอตรงไป Order Service โดยไม่มี mTLS/token เพื่อตรวจว่าถูกปฏิเสธ',
        'ตรวจสอบว่า API Gateway สามารถส่งคำขอข้ามไปยังอินเทอร์เน็ตได้โดยไม่ต้องผ่าน DNS',
        'ทดสอบว่าการเชื่อมต่อจากเครื่องผู้ใช้ปลายทางผ่าน VPN ไม่ต้องตรวจ JWT expiration',
        'วัดความเร็วในการสร้าง container ใหม่ของ Order Service เมื่อมีโหลดเพิ่มขึ้นสองเท่า',
      ],
      answer: [0],
      explanation: 'STE-1.3.2 (K3): การทดสอบ Zero Trust ต้องพิสูจน์ว่า service ปลายทางตรวจสอบยืนยันตัวตนและสิทธิ์ของทุกคำขอ แม้คำขอนั้นมาจากภายในเครือข่ายเดียวกันก็ตาม',
    },
    {
      id: 'ste-1-06', domain: 1, objective: 'STE-1.4.1', type: 'single',
      stem: 'การนำ Open-Source Software (OSS) มาใช้ซ้ำในการพัฒนาซอฟต์แวร์ส่งผลต่อ Security Testing อย่างไร?',
      choices: [
        'ต้องตรวจ SCA/CVE ของไลบรารีที่เก่าและความเสี่ยงด้าน supply chain เพิ่มขึ้น',
        'ทำให้ทีมไม่ต้องทำ security testing ใด ๆ เพราะซอฟต์แวร์โอเพนซอร์สมีผู้ตรวจโค้ดให้แล้วทั่วโลก',
        'ช่วยรับประกันว่าแอปพลิเคชันจะไม่มีช่องโหว่ระดับ Critical จาก dependency ภายนอกอีกเลย',
        'ส่งผลเฉพาะเรื่องความสวยงามของ UI และไม่เกี่ยวข้องกับความปลอดภัยของระบบหลังบ้าน',
      ],
      answer: [0],
      explanation: 'STE-1.4.1 (K2): การใช้ OSS ช่วยลดเวลาพัฒนาแต่เพิ่ม attack surface จาก third-party dependencies จึงต้องมี Software Composition Analysis (SCA), SBOM และการติดตามแพตช์สม่ำเสมอ',
    },

    // ===== Chapter 2: Security Test Techniques (7 Qs: 6 K2, 1 K3) =====
    {
      id: 'ste-2-01', domain: 2, objective: 'STE-2.1.1', type: 'single',
      stem: 'การทดสอบความปลอดภัยแบบ Black-box, Grey-box และ White-box แตกต่างกันอย่างไร?',
      choices: [
        'Black-box ไม่รู้ภายใน, Grey-box รู้บางส่วน, White-box เห็นโค้ดและโครงสร้าง',
        'Black-box ใช้กับระบบคลาวด์, Grey-box ใช้กับมือถือ, White-box ใช้กับเว็บแอปพลิเคชันเท่านั้น',
        'Black-box ทำโดยนักพัฒนา, Grey-box ทำโดยผู้บริหาร, White-box ทำโดยผู้ใช้ปลายทาง',
        'ทั้งสามแบบใช้ข้อมูลซอร์สโค้ดทั้งหมดเหมือนกัน แต่ต่างกันเพียงชื่อเรียกในรายงานผลทดสอบ',
      ],
      answer: [0],
      explanation: 'STE-2.1.1 (K2): ความแตกต่างอยู่ที่ระดับความรู้และการเข้าถึงข้อมูลภายในของระบบเป้าหมาย ซึ่งช่วยให้เลือกเทคนิคทดสอบ (เช่น SAST ใน white-box, pentest ใน black/grey-box) ได้เหมาะสม',
    },
    {
      id: 'ste-2-02', domain: 2, objective: 'STE-2.1.2', type: 'single',
      stem: 'ข้อใดจับคู่ประเภทของ Static Security Testing และ Dynamic Security Testing ได้ถูกต้อง?',
      choices: [
        'Static: SAST โดยไม่รันแอป; Dynamic: DAST/Fuzzing ขณะแอปทำงานจริง',
        'Static: DAST/Penetration Test บน production; Dynamic: อ่านเอกสารสถาปัตยกรรมในห้องประชุม',
        'Static: ยิงโหลดทดสอบความเร็วเซิร์ฟเวอร์; Dynamic: ตรวจไวยากรณ์ซอร์สโค้ดใน IDE',
        'Static และ Dynamic เป็นเทคนิคเดียวกันที่ต้องรันบนระบบ production จริงเท่านั้น',
      ],
      answer: [0],
      explanation: 'STE-2.1.2 (K2): Static testing วิเคราะห์ artifacts (โค้ด, config, design) โดยไม่ execute โปรแกรม ส่วน Dynamic testing ส่ง input เข้าระบบที่กำลังทำงานเพื่อดูพฤติกรรมจริง',
    },
    {
      id: 'ste-2-03', domain: 2, objective: 'STE-2.2.1', type: 'single',
      stem: 'จากความเสี่ยงเชิงโครงสร้างและฟังก์ชันว่า "ผู้ใช้สามารถแก้ไขราคาสินค้าใน request payload ของขั้นตอนชำระเงินได้" ควรออกแบบ Security Test Case อย่างไร?',
      choices: [
        'ดักแก้ราคาใน request เป็น 1 บาท แล้วตรวจว่าเซิร์ฟเวอร์คำนวณใหม่หรือปฏิเสธ',
        'ทดสอบกดปุ่มชำระเงินด้วยบัตรเครดิตที่ถูกต้อง 10 ครั้งเพื่อวัดเวลาตอบสนองเฉลี่ย',
        'ตรวจสอบว่าข้อความแสดงราคารวมบนหน้าจอเป็นตัวเลขที่มีเครื่องหมายจุลภาคถูกต้อง',
        'เปลี่ยนภาษาของหน้าชำระเงินจากภาษาไทยเป็นภาษาอังกฤษแล้วตรวจความครบถ้วนของคำแปล',
      ],
      answer: [0],
      explanation: 'STE-2.2.1 (K3): Parameter/price tampering เป็นความเสี่ยงทั้งเชิงฟังก์ชันและโครงสร้าง (client-side trust) จึงต้องทดสอบโดยแก้ค่าระหว่างส่งและตรวจการคำนวณ/ยืนยันฝั่ง server',
    },
    {
      id: 'ste-2-04', domain: 2, objective: 'STE-2.2.2', type: 'multi',
      stem: 'ในการทดสอบกระบวนการ Identity Reconciliation และ Recertification (การทบทวนและปรับปรุงสิทธิ์ให้ตรงสถานะจริง) ควรตรวจสอบกรณีใด (เลือก 2 ข้อ)',
      choices: [
        'บัญชีพนักงานที่ลาออกหรือย้ายแผนกถูกเพิกถอนสิทธิ์เดิมครบถ้วนตรงตามกำหนดเวลา',
        'สิทธิ์ที่ไม่ตรงกันระหว่างระบบ HR ต้นทางกับระบบ Identity Provider ถูกตรวจพบและแก้ไข',
        'ความเร็วในการเปลี่ยนรูปโปรไฟล์ของพนักงานในระบบสารสนเทศภายในองค์กร',
        'สีของป้ายแสดงสถานะออนไลน์ในแอปพลิเคชันแชตภายในบริษัท',
        'จำนวนตัวอักษรสูงสุดที่รองรับในช่องกรอกชื่อเล่นของผู้ใช้งานทั่วไป',
      ],
      answer: [0, 1],
      explanation: 'STE-2.2.2 (K2): Reconciliation ตรวจความสอดคล้องของข้อมูลตัวตน/สิทธิ์ข้ามระบบ และ Recertification ตรวจว่ามีการทบทวน/เพิกถอนสิทธิ์ที่ไม่จำเป็นหรือของคนที่เปลี่ยนบทบาทแล้ว',
    },
    {
      id: 'ste-2-05', domain: 2, objective: 'STE-2.2.3', type: 'single',
      stem: 'ข้อใดอธิบายวิธีทดสอบ Identity and Access Management (IAM) Control ได้ครอบคลุมที่สุด?',
      choices: [
        'ทดสอบ MFA, session timeout และสิทธิ์การเข้าถึงทั้งแนวราบและแนวตั้ง',
        'ตรวจสอบเพียงว่าหน้าจอล็อกอินมีช่องกรอกชื่อผู้ใช้และรหัสผ่านครบทั้งสองช่อง',
        'ทดสอบเฉพาะบัญชี Admin ว่าสามารถเข้าใช้งานได้โดยไม่เกิด error 500 บนหน้าเว็บ',
        'ตรวจสอบความยาวของชื่อบริษัทในอีเมลแจ้งเตือนการสมัครสมาชิกใหม่ของลูกค้า',
      ],
      answer: [0],
      explanation: 'STE-2.2.3 (K2): การทดสอบ IAM ครอบคลุมทั้ง Authentication (MFA, lockout, session), Authorization (RBAC/ABAC, least privilege, horizontal/vertical escalation) และ lifecycle ของบัญชี',
    },
    {
      id: 'ste-2-06', domain: 2, objective: 'STE-2.2.4', type: 'single',
      stem: 'การทดสอบ Data Protection Control (การควบคุมการปกป้องข้อมูล) มุ่งตรวจสอบเรื่องใดเป็นหลัก?',
      choices: [
        'การเข้ารหัสข้อมูล การทำ masking และการป้องกันข้อมูลรั่วไหลใน log',
        'ความรวดเร็วในการบีบอัดไฟล์รูปภาพเพื่อลดขนาดพื้นที่จัดเก็บบนคลาวด์',
        'ความถูกต้องของการคำนวณภาษีมูลค่าเพิ่มในใบเสร็จรับเงินของลูกค้า',
        'จำนวนคอลัมน์สูงสุดที่แสดงผลได้ในตารางรายงานประจำเดือนบนหน้าเว็บ',
      ],
      answer: [0],
      explanation: 'STE-2.2.4 (K2): Data protection testing ตรวจว่าข้อมูลอ่อนไหวถูกเข้ารหัส (at rest/in transit), ปกปิด (masking/tokenization), ไม่รั่วใน error/log และลบได้อย่างปลอดภัยเมื่อหมดอายุ',
    },
    {
      id: 'ste-2-07', domain: 2, objective: 'STE-2.2.5', type: 'multi',
      stem: 'ในการทดสอบ Protective Technologies เช่น WAF, Firewall หรือ IDS/IPS ควรตรวจสอบประเด็นใด (เลือก 2 ข้อ)',
      choices: [
        'ตรวจว่ากฎป้องกันบล็อกทราฟฟิกโจมตีที่รู้จักได้จริงโดยไม่บล็อกการใช้งานปกติ (false positives)',
        'ตรวจว่าเมื่อตรวจพบการโจมตี ระบบสร้าง log และแจ้งเตือนไปยังทีมเฝ้าระวังได้ถูกต้อง',
        'ปิดการทำงานของ WAF ทั้งหมดในระบบ production เพื่อทดสอบความเร็วสูงสุดของเซิร์ฟเวอร์',
        'ตรวจว่าโลโก้ผู้ผลิตอุปกรณ์ firewall แสดงผลชัดเจนบนหน้าจอคอนโซลผู้ดูแลระบบ',
        'อนุญาตทุกพอร์ตขาเข้าเพื่อความสะดวกในการเชื่อมต่อระยะไกลจากทุกที่',
      ],
      answer: [0, 1],
      explanation: 'STE-2.2.5 (K2): การทดสอบ protective technologies ต้องตรวจทั้งประสิทธิผลการบล็อก/ตรวจจับ (true positive vs false positive/bypass) และความถูกต้องของการบันทึก log/alerting',
    },

    // ===== Chapter 3: The Security Test Process (5 Qs: 4 K2, 1 K3) =====
    {
      id: 'ste-3-01', domain: 3, objective: 'STE-3.1.1', type: 'single',
      stem: 'ใน Security Test Process กิจกรรมใดเป็นความรับผิดชอบหลักในช่วง Test Analysis & Design?',
      choices: [
        'วิเคราะห์ความเสี่ยงและ test basis เพื่อออกแบบ security test cases',
        'สั่งปิดระบบ production ชั่วคราวโดยไม่แจ้งผู้มีส่วนได้ส่วนเสียล่วงหน้า',
        'จัดซื้อใบอนุญาตซอฟต์แวร์สำนักงานและอุปกรณ์คอมพิวเตอร์ให้พนักงานใหม่',
        'ลบหลักฐานการทดสอบทั้งหมดทันทีหลังจากทีมพัฒนาแก้ไขโค้ดเสร็จเรียบร้อย',
      ],
      answer: [0],
      explanation: 'STE-3.1.1 (K2): Test analysis และ design แปลงความเสี่ยง ข้อกำหนด และ threat models ให้เป็น test conditions และ test cases ที่ตรวจสอบได้จริง',
    },
    {
      id: 'ste-3-02', domain: 3, objective: 'STE-3.1.2', type: 'single',
      stem: 'องค์ประกอบสำคัญของ Security Test Environment ที่มีประสิทธิภาพคือข้อใด?',
      choices: [
        'แยกเครือข่ายจาก production มี controls ใกล้เคียงจริง และใช้ข้อมูลทดสอบปลอดภัย',
        'ใช้ฐานข้อมูลลูกค้าจริงจาก production โดยตรงเพื่อให้ผลการทดสอบแม่นยำที่สุด',
        'เปิดสิทธิ์ Admin ให้ผู้ทดสอบทุกคนใช้งานร่วมกันบนบัญชีเดียวโดยไม่ต้องบันทึก log',
        'ปิดการทำงานของระบบยืนยันตัวตนทั้งหมดใน test environment เพื่อให้ง่ายต่อการกดผ่าน',
      ],
      answer: [0],
      explanation: 'STE-3.1.2 (K2): Test environment ต้อง isolated เพื่อความปลอดภัย แต่มี topology/controls เหมือนจริง (realistic) และใช้ anonymized/synthetic test data',
    },
    {
      id: 'ste-3-03', domain: 3, objective: 'STE-3.2.1', type: 'single',
      stem: 'ตัวอย่างของ Security Test ในระดับ Component Test Level (อิงจากโค้ดเบส) คือข้อใด?',
      choices: [
        'เขียน unit test ตรวจว่าฟังก์ชันตรวจ input ป้องกัน SQLi และใช้ parameterized query',
        'จ้างผู้เชี่ยวชาญภายนอกมาทำ social engineering โทรศัพท์หลอกถามรหัสผ่านพนักงานบัญชี',
        'ตรวจสอบสัญญาการให้บริการ (SLA) ระหว่างบริษัทกับผู้ให้บริการอินเทอร์เน็ตภายนอก',
        'สแกนพอร์ตของไฟร์วอลล์ภายนอกอาคารสำนักงานใหญ่จากเครือข่ายสาธารณะอินเทอร์เน็ต',
      ],
      answer: [0],
      explanation: 'STE-3.2.1 (K2): Component-level security testing ทดสอบระดับฟังก์ชัน/โมดูลในโค้ด เช่น input validation, output encoding, cryptographic helper และการจัดการ error',
    },
    {
      id: 'ste-3-04', domain: 3, objective: 'STE-3.2.2', type: 'single',
      stem: 'จาก Design Specification ที่ระบุว่า "Auth Service ส่ง JWT ไปยัง Billing Service ผ่าน TLS" ตัวอย่าง Security Test ในระดับ Component Integration Level คือข้อใด?',
      choices: [
        'ส่ง JWT ที่หมดอายุหรือแก้ payload ข้ามไป Billing Service แล้วตรวจว่าถูกปฏิเสธ',
        'ตรวจสอบความสวยงามของปุ่มกดชำระเงินบนหน้าจอเว็บในเบราว์เซอร์ Safari รุ่นล่าสุด',
        'ทดสอบการอบรมพนักงานเรื่องการตั้งรหัสผ่านที่คาดเดายากในห้องประชุมประจำเดือน',
        'ตรวจสอบขนาดฮาร์ดดิสก์ว่างของเซิร์ฟเวอร์สำรองข้อมูลประจำเดือนในศูนย์ข้อมูล',
      ],
      answer: [0],
      explanation: 'STE-3.2.2 (K2): Component integration level ตรวจการสื่อสารและ trust boundary ระหว่างบริการ เช่น การตรวจ signature/expiry ของ token และ TLS ระหว่าง service',
    },
    {
      id: 'ste-3-05', domain: 3, objective: 'STE-3.2.3', type: 'multi',
      stem: 'ข้อกำหนดธุรกิจระบุว่า "เฉพาะลูกค้าที่ยืนยันตัวตนแล้วจึงจะยื่นคำขอคืนเงินได้ และระบบต้องป้องกันการส่งคำขอซ้ำจาก CSRF" การทำ End-to-End Security Test ควรตรวจขั้นตอนใด (เลือก 2 ข้อ)',
      choices: [
        'ล็อกอินเป็นลูกค้าแล้วยื่นคำขอคืนเงินสำเร็จ พร้อมตรวจว่าระบบปฏิเสธคำขอที่ไม่มี CSRF token',
        'ทดสอบยื่นคำขอคืนเงินโดยไม่แนบ session หรือใช้ session ของลูกค้ารายอื่นแล้วตรวจว่าถูกบล็อก',
        'ตรวจสอบเฉพาะไฟล์ CSS ของหน้าจอประวัติการสั่งซื้อว่าจัดวางปุ่มตรงตามแบบ',
        'ทดสอบการสร้างบัญชีผู้ดูแลระบบในฐานข้อมูลทดสอบโดยไม่ผ่านขั้นตอนคืนเงิน',
        'วัดความเร็วการแสดงผลแอนิเมชันหลังกดปุ่มยืนยันคำขอคืนเงินบนมือถือ',
      ],
      answer: [0, 1],
      explanation: 'STE-3.2.3 (K3): E2E security test ตรวจสอบทั้ง business process flow และข้อกำหนดความปลอดภัยควบคู่กัน (ทั้ง positive flow, authentication/authorization และ CSRF protection)',
    },

    // ===== Chapter 4: Security Testing Standards and Best Practices (4 Qs: 1 K2, 3 K3) =====
    {
      id: 'ste-4-01', domain: 4, objective: 'STE-4.1.1', type: 'single',
      stem: 'ทีมต้องการปรับปรุงการทดสอบความปลอดภัยของเว็บแอปและ API ให้ครอบคลุมความเสี่ยงที่พบบ่อยในอุตสาหกรรม แหล่งมาตรฐานและแนวปฏิบัติใดเหมาะสมที่สุด?',
      choices: [
        'อ้างอิง OWASP ASVS/WSTG และ NIST/ISO 27000 ตามบริบทของระบบเว็บ',
        'ใช้เฉพาะรายการตรวจสอบที่เขียนขึ้นเองโดยไม่อ้างอิงมาตรฐานอุตสาหกรรมใด ๆ เลย',
        'ใช้มาตรฐานความปลอดภัยทางกายภาพของคลังสินค้าแทนมาตรฐานซอฟต์แวร์องค์กร',
        'คัดลอกนโยบายของบริษัทอื่นมาใช้ทั้งหมดโดยไม่ปรับให้เข้ากับเทคโนโลยีของทีม',
      ],
      answer: [0],
      explanation: 'STE-4.1.1 (K3): การเลือกใช้มาตรฐานต้องตรงกับโดเมน (เช่น OWASP ASVS/WSTG สำหรับ web/API, NIST/ISO สำหรับการจัดการความเสี่ยงและ ISMS)',
    },
    {
      id: 'ste-4-02', domain: 4, objective: 'STE-4.2.1', type: 'multi',
      stem: 'ในการจัดลำดับและออกแบบ Security Testing จากข้อมูลช่องโหว่ การประยุกต์ใช้ OWASP, CVE, CWE และ CVSS ข้อใดถูกต้อง (เลือก 2 ข้อ)',
      choices: [
        'ใช้ CVE ระบุช่องโหว่เฉพาะตัวของซอฟต์แวร์/ไลบรารี และใช้ CVSS ช่วยประเมินความรุนแรงเบื้องต้น',
        'ใช้ CWE เพื่อทำความเข้าใจชนิดจุดอ่อนระดับโค้ด/ออกแบบ และใช้ OWASP เป็นแนวทางทดสอบ',
        'ใช้ CVSS เพียงอย่างเดียวตัดสินปล่อยงานโดยไม่ดูบริบทแวดล้อมหรือข้อมูลที่เกี่ยวข้อง',
        'ใช้ CVE เป็นชื่อเรียกคะแนนความรุนแรงตั้งแต่ 0.0 ถึง 10.0 แทน CVSS',
        'ใช้ CWSS เพื่อสร้างรหัสประจำตัวช่องโหว่สาธารณะของผลิตภัณฑ์แต่ละยี่ห้อแทน CVE',
      ],
      answer: [0, 1],
      explanation: 'STE-4.2.1 (K3): CVE = รหัสช่องโหว่เฉพาะตัว, CWE = ประเภทจุดอ่อน (weakness), CVSS = คะแนนความรุนแรงช่องโหว่, CWSS = คะแนนจุดอ่อน และ OWASP ให้รายการความเสี่ยงและวิธีทดสอบ',
    },
    {
      id: 'ste-4-03', domain: 4, objective: 'STE-4.3.1', type: 'single',
      stem: 'ข้อจำกัด (Disadvantage) สำคัญของ Test Oracle ในการทดสอบความปลอดภัยคือข้อใด?',
      choices: [
        'บางกรณีตัดสินอัตโนมัติได้ยากว่าผลลัพธ์ผิดปกติเป็นช่องโหว่จริงหรือ false positive',
        'Test Oracle สามารถค้นหา zero-day vulnerability ทุกชนิดได้โดยไม่ต้องมีผู้ทดสอบวิเคราะห์',
        'การใช้ Test Oracle ทำให้ซอฟต์แวร์ทำงานช้าลงบนเครื่องของผู้ใช้งานจริงหลังปล่อยงาน',
        'Test Oracle ใช้ได้เฉพาะกับระบบที่เขียนด้วยภาษาโปรแกรม C และ C++ เท่านั้น',
      ],
      answer: [0],
      explanation: 'STE-4.3.1 (K2): Security test oracle มักซับซ้อนกว่า functional oracle เพราะต้องแยกแยะผลกระทบด้านความปลอดภัย (false positive/negative) ซึ่งบางครั้งต้องอาศัยผู้เชี่ยวชาญตีความ',
    },
    {
      id: 'ste-4-04', domain: 4, objective: 'STE-4.3.2', type: 'single',
      stem: 'ข้อเสียหรือข้อควรระวังเมื่อทีมพึ่งพา Security Standards และ Best Practices เพียงอย่างเดียวในการทดสอบคือข้อใด?',
      choices: [
        'มาตรฐานอาจครอบคลุมไม่ถึง business logic เฉพาะตัวหรือภัยคุกคามใหม่ของระบบองค์กร',
        'การใช้มาตรฐานทำให้ไม่สามารถใช้เครื่องมือทดสอบอัตโนมัติใด ๆ ใน CI/CD ได้เลย',
        'มาตรฐานความปลอดภัยห้ามไม่ให้ทีมทดสอบเขียน test case เพิ่มเติมจากรายการที่กำหนด',
        'การใช้ best practices ทำให้โค้ดมีขนาดใหญ่ขึ้นจนไม่สามารถคอมไพล์ได้',
      ],
      answer: [0],
      explanation: 'STE-4.3.2 (K3): มาตรฐานเป็น baseline ที่ดีแต่มีความเป็นทั่วไปและอาจตามไม่ทันเทคโนโลยี/ภัยคุกคามใหม่ จึงต้องเสริมด้วย risk analysis และ threat modeling เฉพาะของระบบเสมอ',
    },

    // ===== Chapter 5: Adjusting Security Testing to the Organizational Context (4 Qs: 2 K3, 2 K4) =====
    {
      id: 'ste-5-01', domain: 5, objective: 'STE-5.1.1', type: 'multi',
      stem: 'บริษัทสตาร์ทอัพด้าน SaaS ที่มีทีมขนาดเล็ก 5 คนและใช้บริการ Public Cloud เป็นหลัก กำลังปรับแผน security testing ควรคำนึงถึงบริบทองค์กรข้อใด (เลือก 2 ข้อ)',
      choices: [
        'เน้นเครื่องมืออัตโนมัติใน CI/CD และตรวจการตั้งค่า Cloud/IAM ที่คุ้มค่ากับขนาดทีม',
        'จัดลำดับการทดสอบตามสินทรัพย์และข้อมูลลูกค้าที่เสี่ยงสูงสุดแทนการทดสอบทุกจุดเท่ากัน',
        'ตั้งทีม Red Team ประจำองค์กรขนาด 20 คนทันทีตั้งแต่สัปดาห์แรกหลังก่อตั้ง',
        'ซื้ออุปกรณ์ฮาร์ดแวร์ตรวจจับเครือข่ายสำหรับศูนย์ข้อมูลภายในทั้งที่ใช้ Cloud 100%',
        'ยกเลิกการทดสอบทั้งหมดจนกว่าบริษัทจะมีพนักงานครบ 500 คน',
      ],
      answer: [0, 1],
      explanation: 'STE-5.1.1 (K3): การปรับ security testing ให้เข้ากับบริบทองค์กรต้องดูขนาดทีม งบประมาณ สถาปัตยกรรม (Cloud/SaaS) และความเสี่ยงหลัก เพื่อให้ปฏิบัติได้จริงและคุ้มค่า',
    },
    {
      id: 'ste-5-02', domain: 5, objective: 'STE-5.2.1', type: 'single',
      stem: 'กฎระเบียบใหม่กำหนดให้ข้อมูลการทำธุรกรรมทางการเงินต้องเก็บและประมวลผลภายในประเทศเท่านั้น และต้องเข้ารหัสขณะจัดเก็บ การทดสอบใดตรงกับผลกระทบต่อ security policy นี้?',
      choices: [
        'ตรวจการตั้งค่า region ของ cloud storage/database และการเข้ารหัส at-rest รวมถึง key management',
        'ตรวจว่าหน้าเว็บสามารถแสดงผลสกุลเงินต่างประเทศได้ถูกต้องตามอัตราแลกเปลี่ยน',
        'ทดสอบความเร็วในการดาวน์โหลดรายงาน PDF ประจำปีจากเบราว์เซอร์ของผู้ใช้',
        'ตรวจดูว่าพนักงานฝ่ายขายเข้าใจนโยบายการเบิกค่าเดินทางต่างประเทศหรือไม่',
      ],
      answer: [0],
      explanation: 'STE-5.2.1 (K3): กฎระเบียบ (data residency + encryption at rest) ส่งผลต่อ policy และสถาปัตยกรรม จึงต้องทดสอบเชิงเทคนิคที่การตั้งค่า region, replication และ encryption keys',
    },
    {
      id: 'ste-5-03', domain: 5, objective: 'STE-5.3.1', type: 'single',
      stem: 'เวลา 03:00 น. ระบบตรวจพบการสแกน API endpoints ที่ยังไม่เผยแพร่จากหลาย IP ภายนอก ตามด้วยการยิง credential stuffing ด้วยรายชื่ออีเมลที่รั่วไหลจากเว็บอื่นเพื่อเข้าถึงบัญชีที่มีแต้มสะสมสูง แหล่งที่มาและแรงจูงใจที่น่าจะเป็นไปได้มากที่สุดคือข้อใด?',
      choices: [
        'ผู้โจมตีภายนอก (External/Cybercriminal) ที่มีแรงจูงใจทางการเงินเพื่อขโมยบัญชีไปขายหรือใช้แต้ม',
        'ข้อผิดพลาดจากระบบสำรองข้อมูลอัตโนมัติรายคืนของทีมโครงสร้างพื้นฐานภายใน',
        'ผู้ดูแลฐานข้อมูลภายในกำลังทดสอบความเร็วของ query บนตารางผู้ใช้งาน',
        'การทดสอบตามปกติของเครื่องมือ health check จากผู้ให้บริการ CDN',
      ],
      answer: [0],
      explanation: 'STE-5.3.1 (K4): พฤติกรรมการใช้ IP ภายนอกประกอบกับ credential stuffing เพื่อยึดบัญชีที่มีมูลค่า (แต้มสะสม) ชี้ชัดถึงอาชญากรไซเบอร์ภายนอกที่มีแรงจูงใจทางการเงิน',
    },
    {
      id: 'ste-5-04', domain: 5, objective: 'STE-5.3.1', type: 'single',
      stem: 'หลังบริษัทประกาศเลิกจ้างพนักงานบางส่วน พบว่ามีการดาวน์โหลดไฟล์ออกแบบผลิตภัณฑ์ลับจำนวนมากในช่วงเที่ยงคืนผ่าน VPN ด้วยบัญชีวิศวกรที่กำลังจะพ้นสภาพ โดยไม่มีการสแกนพอร์ตจากภายนอก ข้อสรุปการวิเคราะห์เหตุการณ์ใดถูกต้องที่สุด?',
      choices: [
        'มีแนวโน้มสูงว่าเกิดจาก Insider ที่มีสิทธิ์อยู่แล้ว โดยมีแรงจูงใจด้านความแค้นหรือผลประโยชน์',
        'เป็นการโจมตีแบบ DDoS จากกลุ่มแฮกติวิสต์ภายนอกเพื่อทำให้เว็บไซต์หลักล่ม',
        'เป็นกิจกรรมปกติของบอตค้นหาเว็บทั่วไปที่เข้ามาจัดทำดัชนีไฟล์ออกแบบภายใน',
        'เกิดจากไวรัสคอมพิวเตอร์ที่ติดมากับสาย LAN และสุ่มส่งไฟล์ออกทางเครื่องพิมพ์',
      ],
      answer: [0],
      explanation: 'STE-5.3.1 (K4): การใช้บัญชีและ VPN ที่ถูกต้องในช่วงเวลาเลิกจ้างเพื่อดึงข้อมูลลับ (IP exfiltration) เป็นรูปแบบชัดเจนของ insider threat',
    },

    // ===== Chapter 6: Adjusting Security Testing to Software Development Lifecycle Models (4 Qs: 2 K2, 1 K3, 1 K4) =====
    {
      id: 'ste-6-01', domain: 6, objective: 'STE-6.1.1', type: 'single',
      stem: 'เหตุใดกิจกรรม Security Testing จึงควรครอบคลุมตลอดทั้ง Software Development Lifecycle (SDLC)?',
      choices: [
        'การตรวจพบปัญหาตั้งแต่ระยะแรกมีค่าใช้จ่ายแก้ไขต่ำกว่าและลดความเสี่ยงสะสมก่อนปล่อยงาน',
        'เพื่อเพิ่มจำนวนเอกสารที่ทีมพัฒนาต้องเขียนก่อนเริ่มเขียนโค้ดบรรทัดแรกให้มากที่สุด',
        'เพราะกฎหมายบังคับให้รัน penetration testing ทุกวันตั้งแต่ยังไม่มีซอร์สโค้ด',
        'เพื่อให้ทีมทดสอบสามารถยกเลิกการทดสอบก่อนปล่อยงาน (pre-release) ได้ทั้งหมด',
      ],
      answer: [0],
      explanation: 'STE-6.1.1 (K2): Shift-left และ continuous security testing ตลอด SDLC ช่วยจับข้อบกพร่องเชิงออกแบบและโค้ดได้เร็ว แก้ได้ถูกกว่า และรักษาความปลอดภัยต่อเนื่องหลัง release',
    },
    {
      id: 'ste-6-02', domain: 6, objective: 'STE-6.1.2', type: 'multi',
      stem: 'ทีมเปลี่ยนจาก Waterfall มาเป็น DevOps/CI-CD ที่ deploy วันละหลายครั้ง การปรับกิจกรรม Security Testing ให้เข้ากับโมเดล SDLC ใหม่ข้อใดเหมาะสมที่สุด (เลือก 2 ข้อ)',
      choices: [
        'ผสาน SAST, SCA และ secret scanning แบบอัตโนมัติใน pipeline พร้อมกำหนดเกณฑ์ fail ที่รวดเร็ว',
        'ทำ threat review แบบกระชับต่อ feature/story และรัน DAST/API tests อัตโนมัติบน staging',
        'หยุดการ deploy ทุกครั้งเป็นเวลา 3 สัปดาห์เพื่อรอทำ manual pentest ครบทุก release',
        'ย้ายการตรวจความปลอดภัยทั้งหมดไปทำหลังปล่อยขึ้น production แล้วครบ 1 เดือน',
        'ปิดการตรวจ dependency เพื่อไม่ให้เวลา build ใน pipeline เกิน 1 นาที',
      ],
      answer: [0, 1],
      explanation: 'STE-6.1.2 (K4): ใน DevOps/CI-CD ความเร็วสูง ต้องใช้ automated security gates ใน pipeline ร่วมกับ lightweight threat modeling และ automated API/DAST checks บน staging เพื่อไม่ให้เป็นคอขวด',
    },
    {
      id: 'ste-6-03', domain: 6, objective: 'STE-6.2.1', type: 'single',
      stem: 'ทีมพัฒนาเพิ่งแก้ไขช่องโหว่ Path Traversal ในฟังก์ชันดาวน์โหลดไฟล์และอัปเกรดไลบรารีจัดการไฟล์กลาง การทำ Confirmation Test และ Regression Test ควรทำอย่างไร?',
      choices: [
        'ยิง payload path traversal เดิมและรูปแบบหลบเลี่ยง (confirmation) พร้อมตรวจฟีเจอร์ดาวน์โหลดอื่น (regression)',
        'ตรวจสอบเพียงว่าไฟล์ README ของไลบรารีใหม่ระบุเลขเวอร์ชันล่าสุดถูกต้อง',
        'ทดสอบเฉพาะการอัปโหลดรูปโปรไฟล์โดยไม่ทดสอบฟังก์ชันดาวน์โหลดไฟล์อีกเลย',
        'ลบไฟล์ทดสอบเดิมทิ้งทั้งหมดแล้วเขียนเฉพาะ functional test หน้าแรกใหม่',
      ],
      answer: [0],
      explanation: 'STE-6.2.1 (K3): Confirmation test ยืนยันว่าช่องโหว่ที่แก้หายจริง (รวมถึง bypass payloads) ส่วน regression test ตรวจว่าจุดอื่นที่ใช้ไลบรารีหรือกลไกเดียวกันยังปลอดภัยและทำงานได้',
    },
    {
      id: 'ste-6-04', domain: 6, objective: 'STE-6.2.2', type: 'single',
      stem: 'ผลทดสอบพบว่า API `/api/export` คืนค่า stack trace ที่มีข้อมูลเวอร์ชัน framework, path ของไฟล์บนเซิร์ฟเวอร์ และ SQL query เต็มรูปแบบเมื่อส่งค่าพารามิเตอร์ผิดชนิด ผลกระทบทางเทคนิคหลักคือข้อใด?',
      choices: [
        'Information Disclosure ที่ช่วยให้ผู้โจมตีรู้โครงสร้างระบบและวางแผนเจาะ SQLi หรือช่องโหว่เฉพาะรุ่นต่อได้',
        'Denial of Service ที่ทำให้ฮาร์ดดิสก์ของเซิร์ฟเวอร์เต็มทันทีภายใน 1 วินาที',
        'Cross-Site Request Forgery ที่บังคับให้ผู้ใช้รายอื่นกดโอนเงินโดยไม่รู้ตัว',
        'ไม่มีผลกระทบด้านความปลอดภัยเพราะเป็นเพียงข้อมูลช่วยเหลือสำหรับนักพัฒนา',
      ],
      answer: [0],
      explanation: 'STE-6.2.2 (K2): Detailed error/stack trace leakage เป็น information disclosure ซึ่งลดภาระการสำรวจของผู้โจมตีและอาจเปิดเผยโครงสร้าง query หรือความลับในระบบ',
    },

    // ===== Chapter 7: Security Testing as Part of an Information Security Management System (ISMS) (4 Qs: 3 K2, 1 K3) =====
    {
      id: 'ste-7-01', domain: 7, objective: 'STE-7.1.1', type: 'single',
      stem: 'เกณฑ์การยอมรับของ Security Testing (Acceptance Criteria) ส่งผลต่อการเลือกแนวทางและเทคนิคการทดสอบอย่างไร?',
      choices: [
        'ช่วยกำหนดระดับความครอบคลุมและเทคนิคที่ต้องใช้เพื่อพิสูจน์ว่าผ่านเกณฑ์ความเสี่ยงที่ตั้งไว้',
        'ใช้กำหนดสีของรายงานสรุปผลประจำเดือนสำหรับผู้บริหารระดับสูงเท่านั้น',
        'ทำให้ทีมทดสอบสามารถเลือกใช้เครื่องมือที่ราคาถูกที่สุดได้โดยไม่ต้องสนใจความเสี่ยง',
        'มีผลเฉพาะหลังระบบถูกเจาะข้อมูลสำเร็จแล้วเท่านั้น ไม่ใช้ก่อนปล่อยงาน',
      ],
      answer: [0],
      explanation: 'STE-7.1.1 (K2): Security acceptance criteria กำหนดเงื่อนไขขั้นต่ำที่ระบบต้องผ่าน (เช่น ไม่มี Critical findings, ผ่าน OWASP ASVS L2) จึงเป็นตัวชี้นำการเลือก test approach และ techniques',
    },
    {
      id: 'ste-7-02', domain: 7, objective: 'STE-7.2.1', type: 'single',
      stem: 'บทบาทของ Security Testing ในการทำให้ Information Security Management System (ISMS) มีประสิทธิผลคือข้อใด?',
      choices: [
        'ทวนสอบว่า controls ที่วางไว้ใน ISMS ทำงานได้จริงและให้ข้อมูลป้อนกลับเพื่อปรับปรุงต่อเนื่อง',
        'ใช้แทนที่การจัดทำนโยบายความมั่นคงปลอดภัยสารสนเทศและการประเมินความเสี่ยงทั้งหมด',
        'ทำหน้าที่เป็นเอกสารรับรองทางกฎหมายโดยอัตโนมัติโดยไม่ต้องผ่านผู้ตรวจประเมินภายนอก',
        'จำกัดการเข้าถึงอินเทอร์เน็ตของพนักงานทุกคนในองค์กรตลอดเวลาทำงาน',
      ],
      answer: [0],
      explanation: 'STE-7.2.1 (K2): ในวงจร PDCA ของ ISMS (เช่น ISO/IEC 27001) security testing อยู่ในขั้น Check เพื่อตรวจสอบประสิทธิผลของ controls และนำไปสู่การแก้ไขปรับปรุง (Act)',
    },
    {
      id: 'ste-7-03', domain: 7, objective: 'STE-7.3.1', type: 'multi',
      stem: 'องค์กรต้องการประเมินและยกระดับวุฒิภาวะของ ISMS (ISMS Maturity) ด้านการทดสอบความปลอดภัย แนวทางใดช่วยเพิ่มวุฒิภาวะได้ชัดเจน (เลือก 2 ข้อ)',
      choices: [
        'ขยายขอบเขต test objects จากเว็บหลักให้ครอบคลุม APIs, CI/CD pipelines และโครงสร้าง Cloud',
        'นำเทคนิคทดสอบที่หลากหลายขึ้น (เช่น SAST + DAST + Threat Modeling) มาใช้วัดความครอบคลุม',
        'ลดความถี่ในการทดสอบความปลอดภัยเหลือ 5 ปีต่อครั้งเพื่อลดค่าใช้จ่ายดำเนินงาน',
        'ยกเลิกการติดตามสถานะช่องโหว่หลังส่งรายงานให้ทีมพัฒนาเพื่อลดงานเอกสาร',
        'ใช้เฉพาะการสแกนพอร์ตพื้นฐานเพียงอย่างเดียวสำหรับระบบใหม่ทั้งหมด',
      ],
      answer: [0, 1],
      explanation: 'STE-7.3.1 (K3): การประเมินและยกระดับ ISMS maturity พิจารณาจากการเพิ่มความครอบคลุมของ test objects, ความหลากหลายและความลึกของ test approaches และการวัดผลต่อเนื่อง',
    },
    {
      id: 'ste-7-04', domain: 7, objective: 'STE-7.3.2', type: 'single',
      stem: 'เหตุใดการวัดผลได้ (Measurability) เช่น metrics และ KPIs จึงสำคัญต่อ ISMS?',
      choices: [
        'ช่วยให้เห็นแนวโน้มประสิทธิผลของ controls เช่น เวลาแก้ช่องโหว่ และตัดสินใจปรับปรุงบนฐานข้อมูล',
        'เพื่อใช้เปรียบเทียบความเร็วในการพิมพ์โค้ดของนักพัฒนาแต่ละคนในทีม',
        'เพื่อให้สามารถปิดระบบแจ้งเตือนเหตุผิดปกติได้เมื่อตัวเลขสถิติครบตามเป้า',
        'เพราะมาตรฐานบังคับให้แสดงตัวเลขทุกอย่างต่อสาธารณะบนหน้าเว็บไซต์หลัก',
      ],
      answer: [0],
      explanation: 'STE-7.3.2 (K2): Measurability (เช่น MTTR, defect leakage, test coverage) ทำให้ ISMS บริหารจัดการเชิงข้อมูล วัดความก้าวหน้า และพิสูจน์ประสิทธิผลของการลงทุนด้านความปลอดภัยได้',
    },

    // ===== Chapter 8: Reporting Security Test Results (3 Qs: 1 K2, 2 K3) =====
    {
      id: 'ste-8-01', domain: 8, objective: 'STE-8.1.1', type: 'single',
      stem: 'ความร้ายแรง (Criticality) ของผลการทดสอบความปลอดภัยส่งผลต่อการจัดการและการสื่อสารอย่างไร?',
      choices: [
        'ช่องโหว่รุนแรงสูงต้องจำกัดการเข้าถึงรายงาน แจ้งผู้เกี่ยวข้องเร่งด่วน และยกระดับการติดตามแก้',
        'ช่องโหว่ระดับ Critical ควรส่งทางอีเมลทั่วไปแบบไม่เข้ารหัสให้พนักงานทุกคนรับทราบพร้อมกัน',
        'ช่องโหว่ระดับ Critical และ Low ใช้ช่องทางสื่อสารและระยะเวลาแก้ไขเท่ากันทุกกรณี',
        'ควรเก็บผลการทดสอบระดับ Critical ไว้เป็นความลับโดยไม่แจ้งทีมพัฒนาจนกว่าจะสิ้นปี',
      ],
      answer: [0],
      explanation: 'STE-8.1.1 (K2): ยิ่งผลลัพธ์มีความร้ายแรงสูง ยิ่งต้องควบคุมความลับ (confidentiality) ของรายงานอย่างเข้มงวด แจ้งเตือนทันที (timely escalation) และกำหนด SLA แก้ไขที่สั้น',
    },
    {
      id: 'ste-8-02', domain: 8, objective: 'STE-8.2.1', type: 'multi',
      stem: 'ผลการสแกน DAST บนเว็บแอปพลิเคชันแสดงรายการต่อไปนี้ รายการใดบ่งชี้ว่าพบช่องโหว่จริงที่ต้องวิเคราะห์และรายงานผล (เลือก 2 ข้อ)',
      choices: [
        'การส่ง payload `<script>alert(1)</script>` ในพารามิเตอร์ `name` ถูกสะท้อนกลับโดยไม่ encode (Reflected XSS)',
        'Endpoint `/api/admin/export` ตอบ HTTP 200 พร้อมไฟล์ข้อมูลผู้ใช้เมื่อเรียกด้วย token ของผู้ใช้ทั่วไป',
        'หน้าเว็บสาธารณะ `/robots.txt` คืนค่า HTTP 200 แสดงเส้นทางหน้าประชาสัมพันธ์ทั่วไป',
        'เซิร์ฟเวอร์ตอบ HTTP 404 Not Found เมื่อเรียกไปยังไฟล์ `/backup.sql` ที่ไม่มีอยู่จริง',
        'เบราว์เซอร์แสดงไอคอนแม่กุญแจสีเขียวพร้อมใบรับรอง TLS 1.3 ที่ยังไม่หมดอายุ',
      ],
      answer: [0, 1],
      explanation: 'STE-8.2.1 (K3): การสะท้อนสคริปต์โดยไม่ encode (XSS) และการที่ผู้ใช้ทั่วไปเข้าถึง admin export ได้ (broken access control) เป็นช่องโหว่จริง ส่วน 404 ของไฟล์ไม่มีอยู่จริงและ TLS 1.3 เป็นพฤติกรรมปกติ/false positive',
    },
    {
      id: 'ste-8-03', domain: 8, objective: 'STE-8.3.1', type: 'single',
      stem: 'ทีมพบช่องโหว่ SQL Injection ในฟีเจอร์รายงานที่ต้องใช้เวลาแก้โครงสร้าง query 1 สัปดาห์ แต่ระบบกำลังถูกใช้งานอยู่ วิธีจัดการเพื่อปิดช่องโหว่ที่เหมาะสมที่สุดคือข้อใด?',
      choices: [
        'ใช้ WAF rule ชั่วคราวเป็น compensating control ควบคู่กับการแก้โค้ดด้วย parameterized query ถาวร',
        'ซ่อนปุ่มเมนูรายงานบนหน้าเว็บด้วย CSS `display: none` แล้วถือว่าปิดช่องโหว่ถาวรแล้ว',
        'เปลี่ยนชื่อ URL ของ endpoint รายงานให้ยาวขึ้นโดยไม่แก้ไขโค้ดรับ input ในระบบหลังบ้าน',
        'ปิดระบบฐานข้อมูลทั้งหมดของบริษัทเป็นเวลา 1 สัปดาห์โดยไม่แจ้งผู้ใช้งาน',
      ],
      answer: [0],
      explanation: 'STE-8.3.1 (K3): การแก้ที่ต้นเหตุ (root cause remediation ด้วย parameterized query) คือทางออกถาวร และอาจใช้ compensating control (เช่น WAF/ปิดชั่วคราว) ลดความเสี่ยงระหว่างรอแก้ ไม่ใช่แค่ซ่อน (security through obscurity)',
    },

    // ===== Chapter 9: Security Testing Tools (3 Qs: 2 K2, 1 K3) =====
    {
      id: 'ste-9-01', domain: 9, objective: 'STE-9.1.1', type: 'single',
      stem: 'ทีมต้องการตรวจหา secret keys ที่เผลอ commit ลง Git, ตรวจช่องโหว่ใน npm dependencies, และตรวจช่องโหว่ขณะรัน API บน staging ควรจัดหมวดหมู่เครื่องมืออย่างไร?',
      choices: [
        'ใช้ Secret Scanner + SCA ในระดับโค้ด/repository และใช้ DAST/API Proxy บน staging',
        'ใช้เพียงเครื่องมือ DAST ตัวเดียวสแกน Git commit history และ npm packages ทั้งหมด',
        'ใช้เครื่องมือ Network Port Scanner แทนทั้ง Secret Scanner และ SCA ในทุกขั้นตอน',
        'ใช้เครื่องมือ Stress Test ยิงโหลดแทนการตรวจสอบความลับและช่องโหว่ในซอร์สโค้ด',
      ],
      answer: [0],
      explanation: 'STE-9.1.1 (K3): เครื่องมือแต่ละประเภทมีจุดเด่นต่างกัน: Secret scanner ตรวจข้อมูลลับใน repo, SCA ตรวจ third-party dependencies และ DAST/API testing ตรวจพฤติกรรม runtime',
    },
    {
      id: 'ste-9-02', domain: 9, objective: 'STE-9.2.1', type: 'single',
      stem: 'หลักการทำงานและข้อดีของการใช้ Dynamic Security Testing Tools (เช่น DAST) คือข้อใด?',
      choices: [
        'ทดสอบระบบขณะทำงานจริงจากภายนอก จึงพบปัญหา runtime, headers และ configuration ได้ดี',
        'วิเคราะห์ซอร์สโค้ดทีละบรรทัดได้ตั้งแต่ยังไม่มีระบบทำงานจริงและพบจุดเกิดบั๊กในโค้ดตรง ๆ',
        'สามารถตรวจพบช่องโหว่ในไลบรารีที่ไม่ได้ถูกเรียกใช้ระหว่างรันได้ครบถ้วน 100%',
        'ไม่ต้องมีการตั้งค่าสิทธิ์หรือเตรียม test environment ที่รันแอปพลิเคชันได้',
      ],
      answer: [0],
      explanation: 'STE-9.2.1 (K2): DAST ทำงานแบบ black-box กับระบบที่กำลังรันจริง จึงตรวจจับ misconfiguration, missing headers, auth/session issues และ runtime injection ได้โดยไม่ขึ้นกับภาษาโปรแกรม',
    },
    {
      id: 'ste-9-03', domain: 9, objective: 'STE-9.2.2', type: 'multi',
      stem: 'ข้อใดเป็นคุณลักษณะและข้อจำกัดของ Static Security Testing Tools (SAST) ที่ผู้ทดสอบควรเข้าใจ (เลือก 2 ข้อ)',
      choices: [
        'ตรวจจับรูปแบบโค้ดที่เสี่ยงได้ตั้งแต่ช่วงต้น SDLC โดยไม่ต้องรันโปรแกรม และชี้ตำแหน่งไฟล์/บรรทัดได้',
        'มักเกิด false positives และอาจมองไม่เห็นปัญหาที่เกิดจาก configuration หรือการเชื่อมต่อขณะรันจริง',
        'สามารถทดสอบการตั้งค่า firewall ของเครือข่าย production ได้โดยไม่ต้องดูซอร์สโค้ด',
        'ตรวจจับเฉพาะปัญหาความเร็วของหน้าจอ UI และไม่สามารถวิเคราะห์ซอร์สโค้ดหลังบ้านได้',
        'ทำงานได้โดยไม่ขึ้นกับภาษาโปรแกรมที่ใช้เขียนซอร์สโค้ดเลยแม้แต่น้อย',
      ],
      answer: [0, 1],
      explanation: 'STE-9.2.2 (K2): SAST วิเคราะห์โค้ด/ไบนารีได้เร็วตั้งแต่ใน IDE/CI และชี้บรรทัดโค้ดที่ผิดพลาดได้ แต่ขึ้นกับภาษาโปรแกรม มี false positives และไม่เห็นปัญหา runtime environment/config',
    },
  ],
};
