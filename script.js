// ============================================
// GLOBAL LANGUAGE SYSTEM
// ============================================

// Language state
let currentLanguage = 'ar';

// Translations dictionary (key-based)
const translations = {
    // Navigation
    'nav_home': { ar: 'الرئيسية', en: 'Home' },
    'nav_about': { ar: 'من نحن', en: 'About Us' },
    'nav_services': { ar: 'الخدمات', en: 'Services' },
    'nav_packages': { ar: 'الباقات', en: 'Packages' },
    'nav_gallery': { ar: 'المعرض', en: 'Gallery' },
    'nav_booking': { ar: 'الحجز', en: 'Booking' },
    'nav_faq': { ar: 'الأسئلة الشائعة', en: 'FAQ' },
    'nav_contact': { ar: 'تواصل معنا', en: 'Contact Us' },
    
    // Hero Section
    'hero_welcome': { ar: 'مرحباً بك في', en: 'Welcome to' },
    'hero_brand': { ar: 'Loving Homes', en: 'Loving Homes' },
    'hero_subtitle': { ar: 'شريككم الموثوق في رعاية الكلاب الفاخرة والتدريب والخدمات المتنوعة. نتعامل مع كل كلب كأنه أحد أفراد العائلة.', en: 'Your trusted partner in luxury dog care, training, and various services. We treat every dog like family.' },
    'hero_book': { ar: 'احجز الآن', en: 'Book Now' },
    'hero_services': { ar: 'خدماتنا', en: 'Our Services' },
    'hero_scroll': { ar: 'مرر للأسفل', en: 'Scroll Down' },
    
    // Services Section
    'services_title': { ar: 'خدماتنا', en: 'Our Services' },
    'services_subtitle': { ar: 'ما نقدمه', en: 'What We Offer' },
    'services_desc': { ar: 'رعاية شاملة مصممة خصيصاً لأصدقائنا الأوفياء', en: 'Comprehensive care designed especially for our faithful friends' },
    'service_daycare': { ar: 'رعاية النهار', en: 'Day Care' },
    'service_daycare_desc': { ar: 'بيئة آمنة وممتعة لكلبك أثناء غيابك عن العمل.', en: 'A safe and fun environment for your dog while you are away at work.' },
    'service_training': { ar: 'تدريب الكلاب', en: 'Dog Training' },
    'service_training_desc': { ar: 'برامج تدريب احترافية للكلاب من جميع الأعمار.', en: 'Professional training programs for dogs of all ages.' },
    'service_grooming': { ar: 'العناية بالكلاب', en: 'Dog Grooming' },
    'service_grooming_desc': { ar: 'خدمات تنظيف شاملة تشمل الاستحمام والتقصير والعناية بالشعر.', en: 'Complete grooming services including bathing, trimming, and hair care.' },
    'service_overnight': { ar: 'الإقامة الليلية', en: 'Overnight Stay' },
    'service_overnight_desc': { ar: 'إقامات مريحة مع رعاية متصلة على مدار الساعة.', en: 'Comfortable stays with 24-hour care.' },
    'service_walking': { ar: 'المشي مع الكلاب', en: 'Dog Walking' },
    'service_walking_desc': { ar: 'مشي منتظم للحفاظ على صحة كلبك وسعادته.', en: 'Regular walks to keep your dog healthy and happy.' },
    'service_learn_more': { ar: 'اعرف المزيد', en: 'Learn More' },
    
    // Testimonials
    'testimonials_title': { ar: 'آراء العملاء', en: 'Customer Reviews' },
    'testimonials_subtitle': { ar: 'ماذا يقول عملاؤنا', en: 'What Our Clients Say' },
    
    // Stats
    'stat_happy_dogs': { ar: 'كلب سعيد', en: 'Happy Dogs' },
    'stat_experience': { ar: 'سنوات خبرة', en: 'Years Experience' },
    'stat_staff': { ar: 'موظف متخصص', en: 'Specialized Staff' },
    'stat_satisfaction': { ar: 'نسبة الرضا %', en: 'Satisfaction Rate %' },
    
    // CTA Section
    'cta_title': { ar: 'هل أنت مستعد لإعطاء كلبك أفضل رعاية؟', en: 'Are you ready to give your dog the best care?' },
    'cta_subtitle': { ar: 'احجز الآن ودلل صديقك الوفي بالحب والتميز!', en: 'Book now and treat your faithful friend with love and excellence!' },
    'cta_button': { ar: 'احجز موعداً', en: 'Book Appointment' },
    
    // About Page
    'about_title': { ar: 'من نحن', en: 'About Us' },
    'about_subtitle': { ar: 'تعرف أكثر على شغفنا بالكلاب', en: 'Learn more about our passion for dogs' },
    'about_story_title': { ar: 'قصتنا', en: 'Our Story' },
    'about_story_heading': { ar: 'نقدم رعاية استثنائية للكلاب', en: 'We provide exceptional care for dogs' },
    'about_story_text1': { ar: 'مرحباً بك في Loving Homes Dog Care، الوجهة الأولى في الأردن لخدمات رعاية الحيوانات الأليفة الفاخرة. تأسسنا بمهمة بسيطة: نتعامل مع كل كلب كما لو كان أحد أفراد عائلتنا.', en: 'Welcome to Loving Homes Dog Care, the premier destination in Jordan for luxury pet care services. We were founded with a simple mission: treat every dog as if they were part of our family.' },
    'about_story_text2': { ar: 'يجلب فريقنا من المتخصصين المتمرسين سنوات من الخبرة في رعاية الكلاب والتدريب والعناية. نؤمن بأن كل كلب يستحق الحب والاهتمام وأفضل رعاية ممكنة.', en: 'Our team of experienced professionals brings years of expertise in dog care, training, and grooming. We believe every dog deserves love, attention, and the best care possible.' },
    'about_feature1': { ar: 'طاقم عمل معتمد ومحترف', en: 'Certified and professional staff' },
    'about_feature2': { ar: 'مرافق حديثة مجهزة بالكامل', en: 'Fully equipped modern facilities' },
    'about_feature3': { ar: 'خطط رعاية مخصصة', en: 'Customized care plans' },
    'about_feature4': { ar: 'إشراف ورعاية على مدار الساعة', en: '24-hour supervision and care' },
    
    // Mission Vision Values
    'mission_title': { ar: 'مهمتنا', en: 'Our Mission' },
    'mission_text': { ar: 'تقديم أعلى جودة خدمات رعاية الكلاب في الأردن، مما يضمن حصول كل كلب على الحب والاهتمام والرعاية المهنية التي يستحقها.', en: 'To provide the highest quality dog care services in Jordan, ensuring every dog receives the love, attention, and professional care they deserve.' },
    'vision_title': { ar: 'رؤيتنا', en: 'Our Vision' },
    'vision_text': { ar: 'أن نكون مزود خدمات رعاية الكلاب الأكثر ثقة وحباً في الشرق الأوسط، ووضع معايير التميز في خدمات رعاية الحيوانات الأليفة.', en: 'To be the most trusted and beloved dog care provider in the Middle East, setting the standard for excellence in pet care services.' },
    'values_title': { ar: 'قيمنا', en: 'Our Values' },
    'values_text': { ar: 'الحب، الرحمة، الاحتراف، والتفاني توجه كل ما نقوم به. سعادة كلبك هي أولويتنا القصوى.', en: 'Love, compassion, professionalism, and dedication guide everything we do. Your dog\'s happiness is our top priority.' },
    
    // Team Section
    'team_title': { ar: 'تعرف على فريقنا', en: 'Meet Our Team' },
    'team_subtitle': { ar: 'الوجوه المحبة وراء رعايتنا', en: 'The loving faces behind our care' },
    'team_desc': { ar: 'فريقنا المتمرس من المتخصصين شغوف بالكلاب', en: 'Our experienced team of professionals is passionate about dogs' },
    'team_member1_name': { ar: 'د. محمد الفقيه', en: 'Dr. Mohammad Al-Faqih' },
    'team_member1_role': { ar: 'المؤسس والرئيس التنفيذي', en: 'Founder and CEO' },
    'team_member2_name': { ar: 'سارة أحمد', en: 'Sarah Ahmed' },
    'team_member2_role': { ar: 'مديرة التدريب', en: 'Training Manager' },
    'team_member3_name': { ar: 'عمر حسن', en: 'Omar Hassan' },
    'team_member3_role': { ar: 'مدير العناية الشاملة', en: 'Grooming Manager' },
    'team_member4_name': { ar: 'ليلى خليل', en: 'Leila Khalil' },
    'team_member4_role': { ar: 'مديرة رعاية النهار', en: 'Day Care Manager' },
    
    // Why Choose Us
    'why_title': { ar: 'لماذا تختارنا', en: 'Why Choose Us' },
    'why_subtitle': { ar: 'فرق Loving Homes', en: 'Choose Loving Homes' },
    'why_experts': { ar: 'خبراء متخصصون', en: 'Expert Professionals' },
    'why_experts_desc': { ar: 'يتكون فريقنا من محترفين معتمدين بخبرة سنوات في رعاية الكلاب والسلوك.', en: 'Our team consists of certified professionals with years of experience in dog care and behavior.' },
    'why_safe': { ar: 'بيئة آمنة', en: 'Safe Environment' },
    'why_safe_desc': { ar: 'مرافق حديثة ونظيفة مصممة خصيصاً لأمن وراحة كلبك.', en: 'Modern, clean facilities designed specifically for your dog\'s safety and comfort.' },
    'why_personalized': { ar: 'رعاية مخصصة', en: 'Personalized Care' },
    'why_personalized_desc': { ar: 'كل كلب فريد. نحن نخطط خطط رعاية مخصصة تناسب احتياجات حيوانك الأليف.', en: 'Every dog is unique. We create customized care plans tailored to your pet\'s needs.' },
    'why_pricing': { ar: 'تسعير شفاف', en: 'Transparent Pricing' },
    'why_pricing_desc': { ar: 'لا توجد رسوم خفية. تسعير واضح وتنافسي لجميع خدماتنا.', en: 'No hidden fees. Clear, competitive pricing for all our services.' },
    
    // Services Detail Page
    'services_detail_title': { ar: 'خدماتنا', en: 'Our Services' },
    'services_detail_subtitle': { ar: 'رعاية شاملة لأصدقائنا الأوفياء', en: 'Comprehensive care for our faithful friends' },
    'detail_daycare_title': { ar: 'رعاية النهار', en: 'Day Care' },
    'detail_daycare_desc': { ar: 'بيئة آمنة وممتعة لكلبك أثناء غيابك عن العمل. يشمل اللعب والإشراف والمتابعة.', en: 'A safe and fun environment for your dog while you are away at work. Includes play, supervision, and monitoring.' },
    'detail_daycare_feature1': { ar: 'إشراف متواصل', en: 'Continuous supervision' },
    'detail_daycare_feature2': { ar: 'اللعب والنشاط', en: 'Play and activity' },
    'detail_daycare_feature3': { ar: 'تغذية منتظمة', en: 'Regular feeding' },
    'detail_daycare_feature4': { ar: 'تقارير يومية', en: 'Daily reports' },
    'detail_training_title': { ar: 'تدريب الكلاب', en: 'Dog Training' },
    'detail_training_desc': { ar: 'برامج تدريب احترافية للكلاب من جميع الأعمار والمستويات.', en: 'Professional training programs for dogs of all ages and levels.' },
    'detail_training_feature1': { ar: 'تدريب أساسي', en: 'Basic training' },
    'detail_training_feature2': { ar: 'تصحيح السلوك', en: 'Behavior correction' },
    'detail_training_feature3': { ar: 'تدريب متقدم', en: 'Advanced training' },
    'detail_training_feature4': { ar: 'متابعة مستمرة', en: 'Continuous follow-up' },
    'detail_grooming_title': { ar: 'العناية الشاملة', en: 'Dog Grooming' },
    'detail_grooming_desc': { ar: 'خدمات تنظيف شاملة تجعل كلبك يبدو ويشعر بأفضل حال.', en: 'Complete grooming services to make your dog look and feel their best.' },
    'detail_grooming_feature1': { ar: 'استحمام كامل', en: 'Full bath' },
    'detail_grooming_feature2': { ar: 'قص الشعر', en: 'Hair trimming' },
    'detail_grooming_feature3': { ar: 'تقليم الأظافر', en: 'Nail trimming' },
    'detail_grooming_feature4': { ar: 'تنظيف الأذنين', en: 'Ear cleaning' },
    'detail_overnight_title': { ar: 'الإقامة الليلية', en: 'Overnight Stay' },
    'detail_overnight_desc': { ar: 'إقامات مريحة مع رعاية متصلة على مدار الساعة.', en: 'Comfortable stays with 24-hour care.' },
    'detail_overnight_feature1': { ar: 'غرفة خاصة', en: 'Private room' },
    'detail_overnight_feature2': { ar: 'مراقبة 24 ساعة', en: '24-hour monitoring' },
    'detail_overnight_feature3': { ar: 'تمارين يومية', en: 'Daily exercises' },
    'detail_overnight_feature4': { ar: 'تحديثات مستمرة', en: 'Continuous updates' },
    'detail_walking_title': { ar: 'المشي مع الكلاب', en: 'Dog Walking' },
    'detail_walking_desc': { ar: 'مشي منتظم للحفاظ على صحة كلبك وسعادته ونشاطه.', en: 'Regular walks to keep your dog healthy, happy, and active.' },
    'detail_walking_feature1': { ar: 'جولات منتظمة', en: 'Regular walks' },
    'detail_walking_feature2': { ar: 'مسارات آمنة', en: 'Safe routes' },
    'detail_walking_feature3': { ar: 'مراقبة صحية', en: 'Health monitoring' },
    'detail_walking_feature4': { ar: 'تقارير مفصلة', en: 'Detailed reports' },
    
    // Packages Page
    'packages_title': { ar: 'الباقات', en: 'Packages' },
    'packages_subtitle': { ar: 'اختر الخطة المناسبة لكلبك', en: 'Choose the right plan for your dog' },
    'packages_most_popular': { ar: 'الأكثر شعبية', en: 'Most Popular' },
    
    // Gallery Page
    'gallery_title': { ar: 'المعرض', en: 'Gallery' },
    'gallery_subtitle': { ar: 'شاهد لحظات الكلاب السعيدة', en: 'See moments of happy dogs' },
    'gallery_all': { ar: 'الكل', en: 'All' },
    'gallery_dogs': { ar: 'الكلاب', en: 'Dogs' },
    'gallery_facilities': { ar: 'المرافق', en: 'Facilities' },
    'gallery_activities': { ar: 'الأنشطة', en: 'Activities' },
    
    // Booking Page
    'booking_title': { ar: 'الحجز', en: 'Booking' },
    'booking_subtitle': { ar: 'املأ النموذج واحجز موعدك بسهولة', en: 'Fill out the form and book easily' },
    'booking_desc': { ar: 'املأ النموذج التالي واحجز موعدك بسهولة. سنتواصل معك قريباً لتأكيد الحجز.', en: 'Fill out the following form and book your appointment easily. We will contact you soon to confirm your booking.' },
    'booking_info': { ar: 'معلومات الحجز', en: 'Booking Information' },
    'booking_name': { ar: 'الاسم الكامل', en: 'Full Name' },
    'booking_email': { ar: 'البريد الإلكتروني', en: 'Email' },
    'booking_phone': { ar: 'رقم الهاتف', en: 'Phone Number' },
    'booking_dogname': { ar: 'اسم الكلب', en: 'Dog Name' },
    'booking_servicetype': { ar: 'نوع الخدمة', en: 'Service Type' },
    'booking_selectservice': { ar: 'اختر الخدمة', en: 'Select Service' },
    'booking_date': { ar: 'التاريخ المفضل', en: 'Preferred Date' },
    'booking_notes': { ar: 'ملاحظات إضافية', en: 'Additional Notes' },
    'booking_submit': { ar: 'تأكيد الحجز', en: 'Confirm Booking' },
    'booking_success_title': { ar: 'شكراً لك!', en: 'Thank You!' },
    'booking_success_msg': { ar: 'تم استلام حجزك بنجاح. سيتواصل معك فريقنا قريباً.', en: 'Your booking has been received successfully. Our team will contact you soon.' },
    'booking_new': { ar: 'حجز جديد', en: 'New Booking' },
    
    // FAQ Page
    'faq_title': { ar: 'الأسئلة الشائعة', en: 'FAQ' },
    'faq_subtitle': { ar: 'إجابات على استفساراتكم الأكثر شيوعاً', en: 'Answers to your most common questions' },
    'faq_q1': { ar: 'ما هي ساعات العمل؟', en: 'What are your working hours?' },
    'faq_a1': { ar: 'نحن نعمل من السبت إلى الخميس من الساعة 8 صباحاً حتى الساعة 8 مساءً. يوم الجمعة من الساعة 10 صباحاً حتى الساعة 6 مساءً. نحن أيضاً نوفر خدمة الإقامة الليلية على مدار الساعة.', en: 'We work from Saturday to Thursday from 8 AM to 8 PM. Friday from 10 AM to 6 PM. We also offer 24-hour overnight stays.' },
    'faq_q2': { ar: 'هل تقبلون جميع السلالات؟', en: 'Do you accept all breeds?' },
    'faq_a2': { ar: 'نعم، نحن نرحب بجميع السلالات والأحجام. كلبك سيكون في أمان معنا.', en: 'Yes, we welcome all breeds and sizes. Your dog will be safe with us.' },
    'faq_q3': { ar: 'ما هي إجراءات الحجز؟', en: 'What is the booking process?' },
    'faq_a3': { ar: 'يمكنك الحجز عبر الموقع الإلكتروني أو الاتصال بنا مباشرة. ستحتاج لملء نموذج بسيط يتضمن معلومات الكلب ومتطلبات الرعاية الخاصة.', en: 'You can book through the website or contact us directly. You will need to fill out a simple form with your dog\'s information and care requirements.' },
    'faq_q4': { ar: 'هل توفرون خدمة النقل؟', en: 'Do you offer pickup service?' },
    'faq_a4': { ar: 'نعم، نوفر خدمة نقل كلبك من وإلى منزلك مقابل رسوم إضافية. يمكنكم طلب هذه الخدمة عند الحجز.', en: 'Yes, we offer dog transport to and from your home for an additional fee. You can request this service when booking.' },
    'faq_q5': { ar: 'ما هي سياسات الإلغاء؟', en: 'What are the cancellation policies?' },
    'faq_a5': { ar: 'يمكن إلغاء الحجز قبل 48 ساعة من الموعد المحدد لاسترداد كامل المبلغ. في حالة الإلغاء المتأخر، يتم خصم 50% من المبلغ.', en: 'You can cancel 48 hours before the scheduled appointment for a full refund. In case of late cancellation, 50% will be deducted.' },
    'faq_q6': { ar: 'هل كلبك يحتاج لتطعيمات؟', en: 'Does my dog need vaccinations?' },
    'faq_a6': { ar: 'نعم، نطلب أن يكون كلبك قد تلقى جميع التطعيمات الأساسية بما في ذلك ضد السعار والجدري. يرجى إحضار سجل التطعيمات عند الوصول.', en: 'Yes, we require your dog to have all basic vaccinations including rabies and distemper. Please bring vaccination records upon arrival.' },
    'faq_q7': { ar: 'كيف يمكنني متابعة كلبي؟', en: 'How can I follow up on my dog?' },
    'faq_a7': { ar: 'نرسل لك تحديثات مصورة يومياً عبر الواتساب. يمكنك أيضاً طلب مكاللة فيديو لمشاهدة كلبك في أي وقت.', en: 'We send you daily photo updates via WhatsApp. You can also request a video call to see your dog at any time.' },
    'faq_q8': { ar: 'ما هي طرق الدفع المتاحة؟', en: 'What payment methods are available?' },
    'faq_a8': { ar: 'نقبل الدفع نقداً، والبطاقات الائتمانية، والتحويل البنكي. يمكنك الدفع عند الوصول أو مقدماً عبر الموقع.', en: 'We accept cash, credit cards, and bank transfer. You can pay upon arrival or in advance through the website.' },
    'faq_contact_title': { ar: 'لم تجد إجابة لسؤالك؟', en: 'Did not find an answer to your question?' },
    'faq_contact_desc': { ar: 'تواصل معنا وسنجيب على جميع استفساراتك', en: 'Contact us and we will answer all your inquiries' },
    
    // Contact Page
    'contact_title': { ar: 'تواصل معنا', en: 'Contact Us' },
    'contact_subtitle': { ar: 'نحن هنا للمساعدة', en: 'We are here to help' },
    'contact_location': { ar: 'الموقع', en: 'Location' },
    'contact_phone': { ar: 'الهاتف', en: 'Phone' },
    'contact_hours': { ar: 'ساعات العمل', en: 'Working Hours' },
    'contact_hours1': { ar: 'السبت - الخميس: 8ص - 8م', en: 'Saturday - Thursday: 8AM - 8PM' },
    'contact_hours2': { ar: 'الجمعة: 10ص - 6م', en: 'Friday: 10AM - 6PM' },
    'contact_address': { ar: 'عمّان، الأردن', en: 'Amman, Jordan' },
    'contact_follow': { ar: 'تابعنا', en: 'Follow Us' },
    'contact_form_title': { ar: 'ارسل لنا رسالة', en: 'Send us a message' },
    'contact_name': { ar: 'الاسم', en: 'Name' },
    'contact_email': { ar: 'البريد الإلكتروني', en: 'Email' },
    'contact_message': { ar: 'الرسالة', en: 'Message' },
    'contact_submit': { ar: 'إرسال الرسالة', en: 'Send Message' },
    'contact_success': { ar: 'شكراً لك! تم إرسال رسالتنا بنجاح.', en: 'Thank you! Your message has been sent successfully.' },
    
    // Footer
    'footer_about': { ar: 'شريككم الموثوق في خدمات رعاية الكلاب الفاخرة. نتعامل مع كل كلب كأنه أحد أفراد العائلة.', en: 'Your trusted partner in luxury dog care services. We treat every dog like family.' },
    'footer_quicklinks': { ar: 'روابط سريعة', en: 'Quick Links' },
    'footer_ourservices': { ar: 'خدماتنا', en: 'Our Services' },
    'footer_copyright': { ar: 'جميع الحقوق محفوظة', en: 'All Rights Reserved' },
    
    // Accessibility
    'access_lang': { ar: 'تبديل اللغة', en: 'Toggle Language' },
    'access_read': { ar: 'قراءة النص', en: 'Read Text' },
    'access_increase': { ar: 'تكبير الخط', en: 'Increase Font' },
    'access_decrease': { ar: 'تصغير الخط', en: 'Decrease Font' },
    'access_dark': { ar: 'الوضع الداكن', en: 'Dark Mode' },
    'access_backtop': { ar: 'العودة للأعلى', en: 'Back to Top' },
    
    // Lightbox
    'lightbox_close': { ar: 'إغلاق', en: 'Close' },
    'lightbox_prev': { ar: 'السابق', en: 'Previous' },
    'lightbox_next': { ar: 'التالي', en: 'Next' },
    
    // Years
    'years_excellence': { ar: ' سنوات من التميز', en: '8 Years of Excellence' },
    
    // Book Now button on service cards
    'book_now': { ar: 'احجز الآن', en: 'Book Now' }
};

// ============================================
// LANGUAGE SYSTEM FUNCTIONS
// ============================================

function applyLanguageDirection(lang) {
    if (lang === 'en') {
        document.documentElement.dir = 'ltr';
        document.documentElement.lang = 'en';
    } else {
        document.documentElement.dir = 'rtl';
        document.documentElement.lang = 'ar';
    }
}

function applyTranslations(lang) {
    // Translate all elements with data-translate attribute
    document.querySelectorAll('[data-translate]').forEach(el => {
        const key = el.getAttribute('data-translate');
        if (translations[key] && translations[key][lang]) {
            el.textContent = translations[key][lang];
        }
    });
    
    // Translate elements with data-ar and data-en attributes
    // Skip navigation links (a elements with href) to preserve links
    document.querySelectorAll('[data-ar][data-en]').forEach(el => {
        // Skip if this is a navigation link
        if (el.tagName === 'A' && el.hasAttribute('href')) {
            return; // Don't modify navigation links
        }
        
        // Skip form inputs - they use placeholder or value
        if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.tagName === 'SELECT') {
            if (el.hasAttribute('placeholder')) {
                el.placeholder = lang === 'ar' ? el.getAttribute('data-ar') : el.getAttribute('data-en');
            }
            return;
        }
        
        // For other elements, change text content
        el.textContent = lang === 'ar' ? el.getAttribute('data-ar') : el.getAttribute('data-en');
    });
}

function toggleLanguage() {
    // Toggle language
    currentLanguage = currentLanguage === 'ar' ? 'en' : 'ar';
    
    // Save to localStorage
    localStorage.setItem('language', currentLanguage);
    
    // Apply direction (RTL/LTR)
    applyLanguageDirection(currentLanguage);
    
    // Apply translations
    applyTranslations(currentLanguage);
    
    // Update language button appearance
    updateLanguageButton();
}

function updateLanguageButton() {
    const langBtn = document.getElementById('langToggleBtn');
    if (langBtn) {
        const span = langBtn.querySelector('span');
        if (span) {
            span.textContent = currentLanguage === 'ar' ? 'ع' : 'E';
        }
        langBtn.setAttribute('title', currentLanguage === 'ar' ? 'Switch to English' : 'تبديل اللغة');
    }
}

function initLanguageToggle() {
    // Load saved language from localStorage
    const savedLanguage = localStorage.getItem('language');
    if (savedLanguage) {
        currentLanguage = savedLanguage;
    } else {
        currentLanguage = 'ar';
    }
    
    // Apply saved language on page load
    applyLanguageDirection(currentLanguage);
    applyTranslations(currentLanguage);
    updateLanguageButton();
    
    // Add click event listener
    const langBtn = document.getElementById('langToggleBtn');
    if (langBtn) {
        langBtn.addEventListener('click', toggleLanguage);
    }
}

// ============================================
// ACCESSIBILITY FEATURES
// ============================================

function initAccessibility() {
    // Font size controls
    const increaseFontBtn = document.getElementById('increaseFontBtn');
    const decreaseFontBtn = document.getElementById('decreaseFontBtn');
    
    let currentFontSize = parseInt(localStorage.getItem('fontSize')) || 100;
    
    function updateFontSize() {
        document.documentElement.style.fontSize = currentFontSize + '%';
        localStorage.setItem('fontSize', currentFontSize);
    }
    
    if (increaseFontBtn) {
        increaseFontBtn.addEventListener('click', function() {
            if (currentFontSize < 140) {
                currentFontSize += 10;
                updateFontSize();
            }
        });
    }
    
    if (decreaseFontBtn) {
        decreaseFontBtn.addEventListener('click', function() {
            if (currentFontSize > 70) {
                currentFontSize -= 10;
                updateFontSize();
            }
        });
    }
    
    // Initialize font size
    updateFontSize();
}

// ============================================
// DARK MODE
// ============================================

function initDarkMode() {
    const darkModeBtn = document.getElementById('darkModeBtn');
    
    // Load saved theme
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
        if (darkModeBtn) {
            darkModeBtn.innerHTML = '<i class="fas fa-sun"></i>';
        }
    }
    
    if (darkModeBtn) {
        darkModeBtn.addEventListener('click', function() {
            const currentTheme = document.documentElement.getAttribute('data-theme');
            if (currentTheme === 'dark') {
                document.documentElement.removeAttribute('data-theme');
                localStorage.setItem('theme', 'light');
                darkModeBtn.innerHTML = '<i class="fas fa-moon"></i>';
            } else {
                document.documentElement.setAttribute('data-theme', 'dark');
                localStorage.setItem('theme', 'dark');
                darkModeBtn.innerHTML = '<i class="fas fa-sun"></i>';
            }
        });
    }
}

// ============================================
// TEXT TO SPEECH
// ============================================

function initTTS() {
    const ttsBtn = document.getElementById('ttsBtn');
    let isSpeaking = false;
    
    // Create context menu for TTS
    document.addEventListener('contextmenu', function(e) {
        const selection = window.getSelection().toString().trim();
        if (selection.length > 0) {
            e.preventDefault();
            
            // Remove existing menu
            const existingMenu = document.getElementById('tts-context-menu');
            if (existingMenu) existingMenu.remove();
            
            const menu = document.createElement('div');
            menu.id = 'tts-context-menu';
            menu.style.cssText = `
                position: fixed;
                top: ${e.clientY}px;
                left: ${e.clientX}px;
                background: white;
                border-radius: 8px;
                box-shadow: 0 4px 12px rgba(0,0,0,0.15);
                padding: 8px 0;
                z-index: 10000;
                min-width: 150px;
            `;
            
            const readItem = document.createElement('div');
            readItem.textContent = currentLanguage === 'ar' ? 'قراءة النص' : 'Read Text';
            readItem.style.cssText = 'padding: 10px 16px; cursor: pointer; color: #333;';
            readItem.onmouseover = function() { this.style.background = '#f5f5f5'; };
            readItem.onmouseout = function() { this.style.background = 'white'; };
            readItem.onclick = function() {
                speakText(selection);
                menu.remove();
            };
            
            menu.appendChild(readItem);
            document.body.appendChild(menu);
            
            // Close menu on click elsewhere
            setTimeout(() => {
                document.addEventListener('click', function() {
                    menu.remove();
                }, { once: true });
            }, 100);
        }
    });
    
    // Button click TTS
    if (ttsBtn) {
        ttsBtn.addEventListener('click', function() {
            const selection = window.getSelection().toString().trim();
            if (selection.length > 0) {
                speakText(selection);
            }
        });
    }
    
    function speakText(text) {
        if (isSpeaking) {
            window.speechSynthesis.cancel();
            isSpeaking = false;
            return;
        }
        
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = currentLanguage === 'ar' ? 'ar-SA' : 'en-US';
        utterance.rate = 1;
        
        utterance.onstart = function() {
            isSpeaking = true;
        };
        
        utterance.onend = function() {
            isSpeaking = false;
        };
        
        window.speechSynthesis.speak(utterance);
    }
}

// ============================================
// NAVIGATION
// ============================================

function initNavigation() {
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            
            const spans = navToggle.querySelectorAll('span');
            if (navMenu.classList.contains('active')) {
                spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });
        
        // Close menu on link click
        navMenu.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', function() {
                navMenu.classList.remove('active');
                const spans = navToggle.querySelectorAll('span');
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            });
        });
    }
    
    // Navbar scroll effect
    const navbar = document.getElementById('navbar');
    if (navbar) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 50) {
                navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
            } else {
                navbar.style.boxShadow = 'none';
            }
        });
    }
}

// ============================================
// BACK TO TOP
// ============================================

function initBackToTop() {
    const backToTop = document.getElementById('backToTop');
    
    if (backToTop) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 300) {
                backToTop.classList.add('visible');
            } else {
                backToTop.classList.remove('visible');
            }
        });
        
        backToTop.addEventListener('click', function() {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
}

// ============================================
// TESTIMONIAL SLIDER
// ============================================

function initTestimonialSlider() {
    const track = document.querySelector('.testimonial-track');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    
    if (track && prevBtn && nextBtn) {
        let currentIndex = 0;
        const cards = track.querySelectorAll('.testimonial-card');
        const totalCards = cards.length;
        
        function updateSlider() {
            track.style.transform = `translateX(-${currentIndex * 100}%)`;
        }
        
        prevBtn.addEventListener('click', function() {
            currentIndex = currentIndex > 0 ? currentIndex - 1 : totalCards - 1;
            updateSlider();
        });
        
        nextBtn.addEventListener('click', function() {
            currentIndex = currentIndex < totalCards - 1 ? currentIndex + 1 : 0;
            updateSlider();
        });
        
        // Auto slide
        setInterval(function() {
            currentIndex = currentIndex < totalCards - 1 ? currentIndex + 1 : 0;
            updateSlider();
        }, 5000);
    }
}

// ============================================
// FAQ ACCORDION
// ============================================

function initFAQAccordion() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        if (question) {
            question.addEventListener('click', function() {
                const isActive = item.classList.contains('active');
                
                // Close all
                faqItems.forEach(faq => {
                    faq.classList.remove('active');
                    const icon = faq.querySelector('.faq-question i');
                    if (icon) {
                        icon.classList.remove('fa-minus');
                        icon.classList.add('fa-plus');
                    }
                });
                
                // Open clicked
                if (!isActive) {
                    item.classList.add('active');
                    const icon = item.querySelector('.faq-question i');
                    if (icon) {
                        icon.classList.remove('fa-plus');
                        icon.classList.add('fa-minus');
                    }
                }
            });
        }
    });
}

// ============================================
// GALLERY
// ============================================

function initGallery() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.querySelector('.lightbox-img');
    const lightboxClose = document.querySelector('.lightbox-close');
    
    if (filterBtns.length > 0 && galleryItems.length > 0) {
        filterBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                const filter = this.getAttribute('data-filter');
                
                filterBtns.forEach(b => b.classList.remove('active'));
                this.classList.add('active');
                
                galleryItems.forEach(item => {
                    const category = item.getAttribute('data-category');
                    
                    if (filter === 'all' || category === filter) {
                        item.style.display = 'block';
                    } else {
                        item.style.display = 'none';
                    }
                });
            });
        });
    }
    
    // Lightbox
    if (lightbox && lightboxImg) {
        galleryItems.forEach(item => {
            item.addEventListener('click', function() {
                const img = this.querySelector('img');
                const video = this.querySelector('video');
                if (img) {
                    lightboxImg.src = img.src;
                    lightbox.classList.add('active');
                    document.body.style.overflow = 'hidden';
                } else if (video) {
                    // For video, replace lightbox img with video temporarily
                    lightboxImg.style.display = 'none';
                    const lightboxVideo = document.createElement('video');
                    lightboxVideo.src = video.src;
                    lightboxVideo.controls = true;
                    lightboxVideo.style.maxWidth = '90%';
                    lightboxVideo.style.maxHeight = '90%';
                    lightboxVideo.style.borderRadius = 'var(--radius-md)';
                    lightbox.appendChild(lightboxVideo);
                    lightboxVideo.play();
                    lightbox.classList.add('active');
                    document.body.style.overflow = 'hidden';
                }
            });
        });
        
        if (lightboxClose) {
            lightboxClose.addEventListener('click', function() {
                lightbox.classList.remove('active');
                document.body.style.overflow = 'auto';
            });
        }
        
        lightbox.addEventListener('click', function(e) {
            if (e.target === lightbox) {
                lightbox.classList.remove('active');
                document.body.style.overflow = 'auto';
            }
        });
    }
}

// ============================================
// BOOKING FORM
// ============================================

function initBookingForm() {
    const bookingForm = document.getElementById('bookingForm');
    const successMessage = document.getElementById('successMessage');
    const newBookingBtn = document.getElementById('newBooking');
    
    // Handle URL parameter for service selection
    const urlParams = new URLSearchParams(window.location.search);
    const service = urlParams.get('service');
    if (service) {
        const serviceSelect = document.getElementById('serviceType');
        if (serviceSelect) {
            serviceSelect.value = service;
        }
    }
    
    // Set minimum date
    const dateInput = document.getElementById('date');
    if (dateInput) {
        const today = new Date().toISOString().split('T')[0];
        dateInput.setAttribute('min', today);
    }
    
    if (bookingForm) {
        bookingForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            let isValid = true;
            
            // Validate required fields
            const fields = ['name', 'email', 'phone', 'dogName', 'serviceType', 'date'];
            fields.forEach(fieldId => {
                const field = document.getElementById(fieldId);
                if (field && !field.value.trim()) {
                    isValid = false;
                    field.parentElement.classList.add('error');
                } else if (field) {
                    field.parentElement.classList.remove('error');
                }
            });
            
            if (isValid) {
                bookingForm.style.display = 'none';
                if (successMessage) {
                    successMessage.classList.add('active');
                }
            }
        });
    }
    
    if (newBookingBtn && bookingForm && successMessage) {
        newBookingBtn.addEventListener('click', function() {
            bookingForm.reset();
            successMessage.classList.remove('active');
            bookingForm.style.display = 'flex';
        });
    }
}

// ============================================
// CONTACT FORM
// ============================================

function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    const contactSuccess = document.getElementById('contactSuccess');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('contactName');
            const email = document.getElementById('contactEmail');
            const message = document.getElementById('contactMessage');
            
            if (name && email && message) {
                contactForm.style.display = 'none';
                if (contactSuccess) {
                    contactSuccess.classList.add('active');
                }
                
                setTimeout(function() {
                    contactForm.reset();
                    contactForm.style.display = 'flex';
                    contactSuccess.classList.remove('active');
                }, 5000);
            }
        });
    }
}

// ============================================
// PARTICLES
// ============================================

function initParticles() {
    const particlesContainer = document.getElementById('particles');
    
    if (particlesContainer) {
        const particleCount = 30;
        
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.classList.add('particle');
            particle.style.left = Math.random() * 100 + '%';
            particle.style.animationDelay = Math.random() * 15 + 's';
            particle.style.animationDuration = (10 + Math.random() * 10) + 's';
            
            const colors = ['#ff6b6b', '#4ecdc4', '#ffe66d'];
            particle.style.background = colors[Math.floor(Math.random() * colors.length)];
            
            particlesContainer.appendChild(particle);
        }
    }
}

// ============================================
// STATS COUNTER
// ============================================

function initStatsCounter() {
    const statNumbers = document.querySelectorAll('.stat-number');
    
    if (statNumbers.length > 0) {
        const observerOptions = { threshold: 0.5 };
        
        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const target = entry.target;
                    const countTo = parseInt(target.getAttribute('data-count'));
                    animateCounter(target, 0, countTo, 2000);
                    observer.unobserve(target);
                }
            });
        }, observerOptions);
        
        statNumbers.forEach(stat => observer.observe(stat));
    }
}

function animateCounter(element, start, end, duration) {
    let startTimestamp = null;
    
    function step(timestamp) {
        if (!startTimestamp) startTimestamp = timestamp;
        
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        
        const current = Math.floor(progress * (end - start) + start);
        element.textContent = current + '+';
        
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    }
    
    window.requestAnimationFrame(step);
}

// ============================================
// SCROLL ANIMATIONS
// ============================================

function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('[data-aos]');
    
    if (animatedElements.length > 0) {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const delay = entry.target.getAttribute('data-delay') || 0;
                    setTimeout(function() {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                    }, delay);
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);
        
        animatedElements.forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(el);
        });
    }
}

// ============================================
// INITIALIZE EVERYTHING
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    // Initialize language system first
    initLanguageToggle();
    
    // Initialize all other features
    initNavigation();
    initAccessibility();
    initDarkMode();
    initTTS();
    initBackToTop();
    initTestimonialSlider();
    initFAQAccordion();
    initGallery();
    initBookingForm();
    initContactForm();
    initParticles();
    initStatsCounter();
    initScrollAnimations();
});

