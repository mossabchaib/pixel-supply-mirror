import { t as instance } from "../_libs/i18next.mjs";
import { n as initReactI18next } from "../_libs/react-i18next.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/i18n-DpmDktk5.js
var resources = Object.fromEntries(Object.entries(/* @__PURE__ */ Object.assign({
	"/src/locales/ar.json": {
		app: {
			"name": "Smart Supply Chain",
			"subtitle": "منصة إدارة سلسلة الإمداد",
			"short": "SC",
			"copyright": "© 2026 Smart Supply Chain. جميع الحقوق محفوظة.",
			"workspace": "مساحة العمل",
			"connected": "متصل بالنظام"
		},
		layout: {
			"brand": "سلسلة الإمداد الذكية",
			"tagline": "إدارة العمليات",
			"groups": {
				"overview": "نظرة عامة",
				"operations": "العمليات",
				"management": "الإدارة"
			},
			"notifications": "الإشعارات",
			"profile": "ملفي الشخصي",
			"logout": "تسجيل الخروج",
			"language": "اللغة"
		},
		nav: {
			"overview": "نظرة عامة",
			"operations": "العمليات",
			"management": "الإدارة",
			"dashboard": "لوحة التحكم",
			"notifications": "الإشعارات",
			"orderDetails": "تفاصيل الطلب",
			"users": "المستخدمون",
			"branches": "الفروع",
			"reports": "التقارير",
			"officeOrders": "الطلبات",
			"newOrder": "طلب جديد",
			"incomingOrders": "الطلبات الواردة",
			"inventory": "المخزون",
			"deliveryNotes": "سندات التسليم",
			"purchaseRequests": "طلبات الشراء",
			"purchaseDetails": "تفاصيل طلب الشراء",
			"branchDeliveries": "عمليات التسليم",
			"forbidden": "غير مصرّح",
			"collapse": "طيّ القائمة",
			"expand": "توسيع القائمة",
			"menu": "القائمة"
		},
		roles: {
			"admin": "المدير العام",
			"office_employee": "موظف مكتب",
			"warehouse_manager": "مسؤول المستودع",
			"purchasing_officer": "مسؤول المشتريات",
			"branch_manager": "مسؤول الفرع",
			"driver": "السائق"
		},
		pages: {
			"dashboardSubtitle": "مرحبًا، {{name}}",
			"dashboardEmpty": "لا توجد بيانات لعرضها بعد",
			"dashboardEmptyBody": "ستظهر هنا بيانات مساحة عملك.",
			"empty": "لا توجد سجلات بعد",
			"emptyBody": "ستظهر السجلات هنا عند توفرها.",
			"notificationsEmpty": "أنت على اطلاع بكل جديد",
			"notificationsEmptyBody": "لا توجد إشعارات جديدة في الوقت الحالي.",
			"forbidden": "ليست لديك صلاحية الوصول",
			"forbiddenBody": "هذه الصفحة غير متاحة لدورك الحالي.",
			"subtitle": "مساحة عمل {{role}}",
			"breadcrumb": "الرئيسية"
		},
		common: {
			"search": "بحث…",
			"all": "الكل",
			"previous": "السابق",
			"next": "التالي",
			"page": "صفحة {{page}} من {{total}}",
			"cancel": "إلغاء",
			"confirm": "تأكيد",
			"save": "حفظ التعديلات",
			"saving": "جارٍ الحفظ…",
			"close": "إغلاق",
			"loading": "جارٍ التحميل…",
			"error": "تعذّر تحميل البيانات. يُرجى المحاولة مرة أخرى.",
			"retry": "إعادة المحاولة",
			"noResults": "لا توجد نتائج",
			"filter": "تصفية",
			"profile": "الملف الشخصي",
			"logout": "تسجيل الخروج",
			"fullName": "الاسم الكامل",
			"phone": "رقم الهاتف",
			"saved": "تم حفظ التعديلات",
			"account": "الحساب",
			"today": "اليوم",
			"readAll": "تحديد الكل كمقروء",
			"unread": "غير مقروء",
			"logoutError": "تعذّر تسجيل الخروج. يُرجى المحاولة مرة أخرى."
		},
		status: {
			"draft": "مسودة",
			"sent": "مُرسل",
			"under_review": "قيد المراجعة",
			"approved": "معتمد",
			"awaiting_purchase": "بانتظار الشراء",
			"preparing": "قيد التجهيز",
			"ready_for_delivery": "جاهز للتسليم",
			"assigned_to_driver": "مُسنَد إلى السائق",
			"in_delivery": "قيد التوصيل",
			"delivered": "تم التسليم",
			"rejected": "مرفوض",
			"cancelled": "ملغى",
			"pending": "قيد الانتظار",
			"in_progress": "قيد التنفيذ",
			"purchased": "تم الشراء",
			"assigned": "مُسنَد",
			"in_transit": "في الطريق",
			"failed": "تعذّر التسليم"
		},
		admin: {
			"branches": {
				"add": "إضافة فرع",
				"confirm": {
					"deactivateBody": "هل تريد تعطيل هذا الفرع؟ يمكنك إعادة تفعيله لاحقًا.",
					"deactivateTitle": "تعطيل الفرع"
				},
				"edit": "تعديل الفرع",
				"empty": {
					"body": "ابدأ بإضافة أول فرع.",
					"title": "لا توجد فروع حتى الآن"
				},
				"fields": {
					"address": "العنوان",
					"name": "اسم الفرع"
				},
				"list": "قائمة الفروع",
				"subtitle": "إدارة فروع الشركة وبيانات الاتصال الخاصة بها",
				"toast": {
					"activated": "تم تفعيل الفرع",
					"created": "تمت إضافة الفرع",
					"deactivated": "تم تعطيل الفرع",
					"saveFailed": "تعذّر حفظ الفرع. يُرجى المحاولة مرة أخرى.",
					"updated": "تم تحديث الفرع"
				}
			},
			"common": {
				"actions": "الإجراءات",
				"activate": "تفعيل",
				"active": "نشط",
				"deactivate": "تعطيل",
				"edit": "تعديل",
				"errorBody": "تحقق من اتصالك ثم حاول مرة أخرى.",
				"inactive": "غير نشط",
				"required": "هذا الحقل مطلوب",
				"status": "الحالة"
			},
			"reports": {
				"action": { "statusChanged": "تغيير الحالة" },
				"activityLog": "سجل النشاط",
				"charts": {
					"byBranch": "الطلبات حسب الفرع",
					"byDay": "الطلبات يوميًا خلال آخر 30 يومًا",
					"byStatus": "الطلبات حسب الحالة"
				},
				"columns": {
					"action": "الإجراء",
					"change": "تغيير الحالة",
					"date": "التاريخ",
					"entity": "الكيان",
					"user": "المستخدم"
				},
				"empty": {
					"body": "ستظهر الإحصاءات والرسوم البيانية بمجرد إنشاء الطلبات.",
					"title": "لا توجد طلبات حتى الآن"
				},
				"entity": {
					"deliveryNotes": "سندات التسليم",
					"orders": "الطلبات",
					"purchaseRequests": "طلبات الشراء"
				},
				"logEmpty": {
					"body": "ستظهر هنا تغييرات حالة الطلبات والمشتريات وعمليات التسليم.",
					"title": "لا يوجد نشاط مسجّل"
				},
				"ordersCount": "عدد الطلبات",
				"overview": "ملخص الطلبات",
				"stats": {
					"delivered": "تم التسليم",
					"inProgress": "قيد التنفيذ",
					"rejectedCancelled": "مرفوضة / ملغاة",
					"total": "إجمالي الطلبات"
				},
				"subtitle": "نظرة عامة على الطلبات وسجل نشاط النظام",
				"unknownBranch": "فرع غير معروف"
			},
			"users": {
				"add": "إضافة مستخدم",
				"confirm": {
					"deactivateBody": "لن يتمكن هذا المستخدم من الدخول إلى النظام. يمكنك إعادة تفعيله لاحقًا.",
					"deactivateTitle": "تعطيل المستخدم"
				},
				"edit": "تعديل المستخدم",
				"empty": {
					"body": "ابدأ بإضافة أول مستخدم.",
					"title": "لا يوجد مستخدمون حتى الآن"
				},
				"errors": {
					"createFailed": "تعذّر إنشاء المستخدم",
					"emailTaken": "عنوان البريد الإلكتروني مستخدم بالفعل",
					"loadFailed": "تعذّر تحميل المستخدمين",
					"passwordInvalid": "كلمة المرور غير صالحة",
					"selfDeactivate": "لا يمكنك تعطيل حسابك",
					"selfRestricted": "لا يمكنك تعطيل حسابك أو تغيير دورك",
					"statusUpdateFailed": "تعذّر تحديث حالة المستخدم",
					"unauthorized": "غير مصرّح لك بتنفيذ هذه العملية",
					"updateFailed": "تعذّر تحديث المستخدم"
				},
				"fields": {
					"branch": "الفرع",
					"email": "البريد الإلكتروني",
					"password": "كلمة المرور",
					"role": "الدور"
				},
				"list": "قائمة المستخدمين",
				"noBranch": "بدون فرع",
				"selfNote": "لا يمكنك تغيير دورك أو تعطيل حسابك.",
				"subtitle": "إدارة حسابات المستخدمين وأدوارهم وفروعهم",
				"toast": {
					"activated": "تم تفعيل المستخدم",
					"created": "تمت إضافة المستخدم",
					"deactivated": "تم تعطيل المستخدم",
					"saveFailed": "تعذّر حفظ المستخدم. يُرجى المحاولة مرة أخرى.",
					"updated": "تم تحديث المستخدم"
				},
				"validation": {
					"emailInvalid": "عنوان بريد إلكتروني غير صالح",
					"passwordShort": "يجب أن تتكوّن كلمة المرور من 8 أحرف على الأقل"
				}
			}
		},
		auth: {
			"login": {
				"brandName": "سلسلة الإمداد الذكية",
				"badge": "إدارة ذكية ومتكاملة",
				"heroTitle": "تحكّم في سلسلة الإمداد الخاصة بك",
				"heroHighlight": "من مكان واحد.",
				"heroDescription": "منصة موحّدة لإدارة الطلبات والمخزون والمشتريات وعمليات التسليم، مع متابعة جميع العمليات في الوقت الفعلي.",
				"features": {
					"inventory": {
						"title": "إدارة المخزون",
						"desc": "متابعة المنتجات والكميات"
					},
					"orders": {
						"title": "إدارة الطلبات",
						"desc": "متابعة كاملة لدورة حياة الطلب"
					},
					"delivery": {
						"title": "إدارة عمليات التسليم",
						"desc": "تنظيم عمليات التسليم ومتابعتها"
					},
					"security": {
						"title": "وصول آمن",
						"desc": "صلاحيات الوصول حسب دور المستخدم"
					}
				},
				"mobileTitle": "منصة سلسلة الإمداد الذكية",
				"welcomeTitle": "مرحبًا بعودتك",
				"welcomeSubtitle": "أدخل بيانات حسابك للوصول إلى لوحة التحكم وإدارة عملياتك.",
				"cardTitle": "تسجيل الدخول",
				"cardDescription": "استخدم بريدك الإلكتروني وكلمة المرور",
				"email": "البريد الإلكتروني",
				"password": "كلمة المرور",
				"showPassword": "إظهار كلمة المرور",
				"hidePassword": "إخفاء كلمة المرور",
				"submit": "تسجيل الدخول",
				"submitting": "جارٍ تسجيل الدخول...",
				"secureNote": "وصول آمن مخصّص للمستخدمين المصرّح لهم",
				"errors": {
					"invalidCredentials": "البريد الإلكتروني أو كلمة المرور غير صحيحة",
					"notAuthorized": "هذا الحساب غير مصرّح له بالدخول إلى المنصة"
				}
			},
			"profile": {
				"title": "الملف الشخصي",
				"description": "يمكنك تعديل الاسم ورقم الهاتف فقط.",
				"fullName": "الاسم الكامل",
				"phone": "رقم الهاتف",
				"nameRequired": "الاسم الكامل مطلوب",
				"saved": "تم حفظ التعديلات",
				"saveError": "تعذّر حفظ التعديلات. حاول مرة أخرى."
			}
		},
		branch: {
			"approved": "تم اعتماد سند التسليم وإسناده إلى السائق",
			"bl": {
				"appName": "سلسلة الإمداد الذكية",
				"branch": "الفرع",
				"date": "التاريخ",
				"driver": "السائق",
				"noItems": "لا توجد أصناف",
				"notes": "ملاحظات",
				"order": "رقم الطلب",
				"preview": "سند التسليم",
				"print": "طباعة BL",
				"product": "الصنف",
				"quantity": "الكمية",
				"signDriver": "توقيع السائق",
				"signReceiver": "توقيع المستلم",
				"sku": "SKU",
				"status": "الحالة",
				"title": "سند التسليم",
				"unit": "الوحدة",
				"view": "عرض / طباعة"
			},
			"columns": {
				"bl": "رقم BL",
				"branch": "الفرع",
				"date": "التاريخ",
				"driver": "السائق",
				"order": "الطلب",
				"status": "الحالة"
			},
			"empty": "لا توجد سندات تسليم",
			"emptyBody": "ستظهر السندات هنا عندما يرسلها مسؤول المستودع إلى فرعك.",
			"errors": {
				"denied": "ليست لديك صلاحية اعتماد هذا السند.",
				"generic": "حدث خطأ غير متوقع. يُرجى المحاولة مرة أخرى.",
				"statusChanged": "تغيّرت حالة السند. حدّث الصفحة."
			},
			"listTitle": "سندات التسليم",
			"review": {
				"approve": "اعتماد وإسناد إلى السائق",
				"body": "راجع الأصناف واختر السائق ثم اعتمد السند.",
				"chooseDriver": "اختيار السائق",
				"driver": "السائق",
				"driversError": "تعذّر تحميل قائمة السائقين.",
				"noDrivers": "لا يوجد سائقون متاحون حاليًا.",
				"open": "مراجعة واعتماد",
				"title": "مراجعة سند التسليم"
			},
			"stats": {
				"delivered": "تم التسليم",
				"onTheWay": "مُسنَدة / في الطريق",
				"review": "بانتظار الاعتماد"
			},
			"subtitle": "راجع سندات التسليم الخاصة بفرعك واختر السائق ثم اعتمدها."
		},
		dashboard: {
			"states": {
				"error": "تعذّر تحميل البيانات. يُرجى المحاولة مرة أخرى.",
				"retry": "إعادة المحاولة"
			},
			"columns": {
				"orderNumber": "رقم الطلب",
				"branch": "الفرع",
				"status": "الحالة",
				"date": "التاريخ",
				"purchaseOrder": "الطلب المرتبط",
				"blNumber": "رقم BL"
			},
			"stats": {
				"totalOrders": "إجمالي الطلبات",
				"openOrders": "الطلبات قيد التنفيذ",
				"deliveredOrders": "الطلبات المسلَّمة",
				"openPurchases": "طلبات الشراء المفتوحة",
				"newIncoming": "طلبات واردة جديدة",
				"underReview": "قيد المراجعة",
				"awaitingPurchase": "بانتظار الشراء",
				"preparing": "قيد التجهيز",
				"readyDetail": "جاهزة للتسليم: {{count}}",
				"drafts": "المسودات",
				"inProgressOrders": "قيد التنفيذ",
				"rejectedOrders": "الطلبات المرفوضة",
				"pendingRequests": "طلبات شراء جديدة",
				"inProgressRequests": "قيد التنفيذ",
				"purchasedRequests": "تم الشراء",
				"awaitingApproval": "بانتظار اعتمادك",
				"approvedNotes": "معتمدة",
				"onTheWay": "مُسنَدة / في الطريق",
				"deliveredNotes": "تم التسليم"
			},
			"sections": {
				"ordersByStatus": "الطلبات حسب الحالة (آخر 30 يومًا)",
				"ordersPerDay": "الطلبات خلال آخر 7 أيام",
				"recentOrders": "أحدث الطلبات",
				"pendingIncoming": "طلبات واردة بانتظار المراجعة",
				"myOrders": "طلباتي",
				"openRequests": "طلبات الشراء المفتوحة",
				"deliveries": "سندات التسليم"
			},
			"charts": { "ordersCount": "عدد الطلبات" }
		},
		notifications: {
			"header": {
				"center": "مركز الإشعارات",
				"title": "الإشعارات",
				"subtitle": "تابع آخر التحديثات ونشاط النظام.",
				"markAllRead": "تحديد الكل كمقروء"
			},
			"summary": {
				"total": "إجمالي الإشعارات",
				"unread": "غير مقروءة"
			},
			"list": {
				"title": "جميع الإشعارات",
				"count": "الإشعارات: {{count}}",
				"loading": "جارٍ تحميل الإشعارات...",
				"newBadge": "• جديد"
			},
			"empty": {
				"title": "لا توجد إشعارات",
				"description": "ستظهر هنا التحديثات والأنشطة الجديدة."
			}
		},
		events: {
			"newOrder": "طلب جديد",
			"newOrderBody": "تم إرسال طلب جديد وهو بانتظار المراجعة",
			"newPurchase": "طلب شراء جديد",
			"newPurchaseBody": "تم إنشاء طلب شراء جديد وهو بانتظار المعالجة",
			"lowStock": "تنبيه: مخزون منخفض",
			"lowStockBody": "انخفض مخزون أحد المنتجات إلى ما دون الحد الأدنى",
			"deliveryAssigned": "تم إسناد أمر تسليم",
			"deliveryAssignedBody": "تم إسناد سائق إلى أمر تسليم جديد",
			"orderApproved": "تمت الموافقة على طلبك",
			"orderApprovedBody": "وافق مدير المخزن على طلبك وهو في طريقه للتجهيز",
			"orderRejected": "تم رفض طلبك",
			"orderRejectedBody": "رفض مدير المخزن طلبك، راجع ملاحظات الطلب",
			"orderAssigned": "تم إسناد طلبك إلى سائق",
			"orderAssignedBody": "تم إسناد طلبك إلى سائق للتوصيل",
			"orderInDelivery": "طلبك قيد التوصيل",
			"orderInDeliveryBody": "خرج طلبك للتوصيل",
			"orderDelivered": "تم تسليم الطلب",
			"orderDeliveredBody": "تم تسليم الطلب بنجاح",
			"orderCancelled": "تم إلغاء طلب",
			"orderCancelledBody": "تم إلغاء طلب كان قيد المعالجة",
			"purchaseCompleted": "اكتمل طلب الشراء",
			"purchaseCompletedBody": "تم شراء المنتجات الناقصة وتحديث المخزون",
			"purchaseCancelled": "أُلغي طلب الشراء",
			"purchaseCancelledBody": "تم إلغاء طلب الشراء، راجع الطلب",
			"newDeliveryNote": "سند تسليم جديد",
			"newDeliveryNoteBody": "يوجد سند تسليم جديد بانتظار المراجعة والإسناد",
			"deliveryFailed": "تعذّر التسليم",
			"deliveryFailedBody": "تعذّر تسليم أحد الطلبات"
		},
		orders: {
			"actions": {
				"cancel": "إلغاء الطلب",
				"delete": "حذف المسودة",
				"edit": "تعديل",
				"send": "إرسال الطلب"
			},
			"confirm": {
				"cancelBody": "هل أنت متأكد من إلغاء هذا الطلب؟ لا يمكن التراجع عن هذا الإجراء.",
				"cancelTitle": "إلغاء الطلب",
				"deleteBody": "سيتم حذف المسودة وأصنافها نهائيًا. هل تريد المتابعة؟",
				"deleteTitle": "حذف المسودة"
			},
			"details": {
				"historySubtitle": "سجل التعديلات والعمليات التي تمت على الطلب",
				"historyTitle": "سجل تغييرات الحالة",
				"itemsSubtitle": "المنتجات والكميات المطلوبة",
				"itemsTitle": "أصناف الطلب",
				"notFound": "الطلب غير موجود أو الوصول إليه غير مصرّح به",
				"overviewSubtitle": "المعلومات الأساسية وحالة الطلب",
				"overviewTitle": "نظرة عامة على الطلب",
				"relatedSubtitle": "تفاصيل العمليات المرتبطة بهذا الطلب",
				"relatedTitle": "معلومات مرتبطة",
				"subtitle": "متابعة حالة الطلب وأصنافه",
				"timelineSubtitle": "مراحل تقدّم الطلب"
			},
			"edit": {
				"description": "عدّل الملاحظات والأصناف المطلوبة.",
				"footerNote": "لن تُحفظ التعديلات في المسودة إلا بعد النقر على زر الحفظ.",
				"itemsHint": "إدارة المنتجات والكميات المطلوبة",
				"itemsTitle": "أصناف الطلب",
				"notesHint": "أضف تفاصيل أو تعليمات إضافية للطلب",
				"notesPlaceholder": "اكتب ملاحظاتك هنا...",
				"notesTitle": "ملاحظات الطلب",
				"title": "تعديل المسودة"
			},
			"editor": {
				"addItem": "إضافة صنف",
				"empty": "لم تتم إضافة أي صنف",
				"emptyHint": "ابدأ بإضافة منتجات إلى الطلب",
				"itemNumber": "الصنف {{number}}",
				"productPlaceholder": "اختر منتجًا",
				"removeItem": "حذف الصنف",
				"subtitle": "اختر المنتجات والكميات المطلوبة",
				"title": "أصناف الطلب"
			},
			"errorState": {
				"body": "حدث خطأ أثناء الاتصال بالخادم.",
				"retry": "إعادة المحاولة",
				"title": "تعذّر تحميل البيانات. يُرجى المحاولة مرة أخرى."
			},
			"errors": {
				"deleteBlocked": "تعذّر حذف الطلب: ليست لديك الصلاحية أو لم يعد الطلب مسودة.",
				"noItems": "لا يمكن إرسال طلب بلا أصناف.",
				"notDraft": "لم يعد الطلب مسودة، لذا لا يمكن تعديله.",
				"updateBlocked": "تعذّر تحديث الطلب: تغيّرت حالته أو ليست لديك الصلاحية."
			},
			"fields": {
				"availableQty": "الكمية المتوفرة",
				"branch": "الفرع",
				"createdAt": "تاريخ الإنشاء",
				"creator": "أنشأه",
				"notes": "ملاحظات",
				"orderNumber": "رقم الطلب",
				"product": "المنتج",
				"quantity": "الكمية",
				"requestedQty": "الكمية المطلوبة",
				"sku": "SKU",
				"status": "الحالة",
				"unit": "الوحدة"
			},
			"history": {
				"by": "بواسطة",
				"date": "التاريخ",
				"empty": "لا توجد تغييرات حالة مسجّلة",
				"footer": "سجل نشاط الطلب",
				"from": "الحالة السابقة",
				"subtitle": "متابعة جميع التغييرات التي أُجريت على الطلب",
				"title": "سجل تغييرات الحالة",
				"to": "الحالة الجديدة"
			},
			"items": {
				"empty": "لا توجد أصناف في هذا الطلب",
				"footer": "تفاصيل أصناف الطلب",
				"subtitle": "تفاصيل المنتجات والكميات",
				"title": "أصناف الطلب"
			},
			"related": {
				"deliveries": "سندات التسليم",
				"deliverySubtitle": "سجل عمليات تسليم البضائع المرتبطة",
				"loadFailed": "تعذّر تحميل البيانات. يُرجى المحاولة مرة أخرى.",
				"none": "لا توجد سجلات مرتبطة.",
				"purchaseRequest": "طلب الشراء",
				"purchaseSubtitle": "طلبات الشراء الناتجة عن هذا الطلب",
				"purchases": "طلبات الشراء المرتبطة"
			},
			"timeline": {
				"awaitingPurchase": "ينتظر الطلب شراء الأصناف الناقصة.",
				"cancelled": "تم إلغاء هذا الطلب.",
				"footer": "متابعة مراحل الطلب",
				"rejected": "تم رفض هذا الطلب ولن يستكمل مساره.",
				"statusNotice": "تحديث حالة الطلب",
				"subtitle": "مراحل معالجة الطلب وحالته الحالية",
				"title": "مسار الطلب"
			},
			"toast": {
				"actionFailed": "تعذّر تنفيذ الإجراء",
				"cancelled": "تم إلغاء الطلب",
				"deleted": "تم حذف المسودة",
				"sent": "تم إرسال الطلب",
				"updateFailed": "تعذّر حفظ التعديلات",
				"updated": "تم حفظ تعديلات الطلب"
			},
			"validation": {
				"badQty": "يجب أن تكون الكمية أكبر من صفر.",
				"duplicate": "لا يمكن أن يظهر المنتج نفسه مرتين في الطلب.",
				"noItems": "أضف صنفًا واحدًا على الأقل.",
				"noProduct": "اختر منتجًا في كل سطر."
			}
		},
		office: {
			"newOrder": {
				"errors": { "noBranch": "اختر الفرع." },
				"toast": {
					"savedNotSent": "تم حفظ الطلب كمسودة لكن تعذّر إرساله. أرسله من صفحة التفاصيل.",
					"sent": "تم إرسال الطلب",
					"savedDraft": "تم حفظ الطلب كمسودة",
					"createFailed": "تعذّر إنشاء الطلب. لم يتم حفظ أي بيانات."
				},
				"subtitle": "اختر الفرع والمنتجات المطلوبة",
				"details": "معلومات الطلب",
				"fields": {
					"branch": "الفرع",
					"notes": "ملاحظات"
				},
				"placeholders": { "branch": "اختر الفرع" },
				"items": "منتجات الطلب",
				"actions": {
					"saveDraft": "حفظ كمسودة",
					"send": "إرسال الطلب"
				}
			},
			"orders": {
				"columns": {
					"orderNumber": "رقم الطلب",
					"branch": "الفرع",
					"status": "الحالة",
					"itemsCount": "عدد المنتجات",
					"createdAt": "تاريخ الإنشاء"
				},
				"actions": {
					"view": "عرض",
					"newOrder": "طلب جديد"
				},
				"subtitle": "إنشاء الطلبات ومتابعة حالتها",
				"stats": {
					"total": "إجمالي الطلبات",
					"drafts": "المسودات",
					"inProgress": "قيد التنفيذ",
					"delivered": "تم التسليم"
				},
				"empty": {
					"title": "لا توجد طلبات حتى الآن",
					"description": "ابدأ بإنشاء طلب وإرساله إلى المستودع."
				}
			}
		},
		purchasing: {
			"subtitle": "تابع طلبات الشراء وأدخل الكميات المشتراة وأسعارها.",
			"listTitle": "قائمة طلبات الشراء",
			"requestsCount": "طلبات الشراء: {{count}}",
			"empty": "لا توجد طلبات شراء",
			"emptyBody": "ستظهر هنا طلبات الشراء التي ينشئها مسؤول المستودع.",
			"open": "فتح الطلب",
			"back": "العودة إلى الطلبات",
			"notFound": "طلب الشراء غير موجود",
			"notFoundBody": "ربما تم حذف الطلب أو ليست لديك صلاحية الاطلاع عليه.",
			"cancel": "إلغاء الطلب",
			"cancelled": "تم إلغاء طلب الشراء",
			"detailsSubtitle": "أدخل الكمية المشتراة وسعر الوحدة لكل صنف، ثم أنهِ الشراء لتحديث المخزون.",
			"detailsTitle": "تفاصيل طلب الشراء",
			"detailsHint": "معلومات الطلب وحالته والطلب المرتبط به",
			"itemsTitle": "أصناف طلب الشراء",
			"itemsHint": "إدخال الكميات المشتراة وأسعار الوحدة",
			"noItems": "لا توجد أصناف في هذا الطلب",
			"saved": "تم حفظ التقدّم",
			"saveProgress": "حفظ التقدّم",
			"complete": "إنهاء الشراء",
			"completed": "تم إنهاء الشراء وتحديث المخزون",
			"readOnly": "هذا الطلب مغلق ولا يمكن تعديله بعد الآن.",
			"actionsHint": "احفظ التقدّم للاحتفاظ بالكميات والأسعار المدخلة، أو أنهِ الشراء لتحديث المخزون.",
			"columns": {
				"order": "الطلب",
				"branch": "الفرع",
				"items": "عدد الأصناف",
				"status": "الحالة",
				"date": "تاريخ الإنشاء"
			},
			"stats": {
				"pending": "بانتظار البدء",
				"inProgress": "قيد التنفيذ",
				"purchased": "تم الشراء"
			},
			"info": {
				"status": "حالة طلب الشراء",
				"order": "الطلب",
				"orderStatus": "حالة الطلب",
				"branch": "الفرع",
				"created": "تاريخ الإنشاء",
				"notes": "ملاحظات"
			},
			"cancelConfirm": {
				"title": "إلغاء طلب الشراء",
				"body": "سيتم إلغاء طلب الشراء ولن يمكن تعديله بعد ذلك. هل تريد المتابعة؟"
			},
			"confirm": {
				"title": "تأكيد إنهاء الشراء",
				"body": "ستُضاف الكميات التالية إلى مخزون المستودع المركزي ولن يمكن تعديل الطلب بعد ذلك.",
				"listTitle": "الأصناف التي سيتم تسجيلها",
				"short": "تنبيه: {{count}} من الأصناف بكمية أقل من الكمية المطلوبة.",
				"action": "تأكيد وإنهاء"
			},
			"errors": {
				"statusChanged": "لم يعد طلب الشراء مفتوحًا للتعديل. حدّث الصفحة.",
				"denied": "ليست لديك صلاحية تعديل هذا الطلب.",
				"generic": "حدث خطأ غير متوقع. يُرجى المحاولة مرة أخرى.",
				"invalidNumber": "أدخل رقمًا صالحًا (0 أو أكثر)",
				"priceRequired": "أدخل سعر الوحدة",
				"fixFields": "صحّح الحقول المحددة ثم حاول مرة أخرى.",
				"noQuantity": "أدخل كمية مشتراة لصنف واحد على الأقل."
			},
			"items": {
				"count": "عدد الأصناف",
				"heading": "أصناف الطلب",
				"product": "الصنف",
				"required": "الكمية المطلوبة",
				"stock": "المخزون الحالي",
				"purchased": "الكمية المشتراة",
				"unitPrice": "سعر الوحدة",
				"total": "الإجمالي",
				"grandTotal": "إجمالي تكلفة الشراء",
				"short": "أقل من الكمية المطلوبة",
				"editHint": "أدخل الكميات والأسعار الفعلية لكل صنف",
				"viewHint": "تفاصيل الأصناف والكميات المسجّلة",
				"editable": "قابل للتعديل"
			}
		},
		warehouse: {
			"delivery": {
				"blNumber": "رقم BL",
				"branch": "الفرع",
				"branchManager": "مسؤول الفرع",
				"create": "إنشاء BL",
				"createHint": "تأكد من تجهيز الأصناف التالية. سيُرسل سند التسليم إلى مسؤول الفرع للمراجعة.",
				"createTitle": "إنشاء سند تسليم للطلب {{number}}",
				"created": "تم إنشاء سند التسليم",
				"createdAt": "تاريخ الإنشاء",
				"createdBy": "أنشأه",
				"details": "التفاصيل",
				"driver": "السائق",
				"empty": "لا توجد سندات تسليم حتى الآن",
				"emptyBody": "ستظهر سندات التسليم هنا بعد تجهيز الطلبات.",
				"forOrder": "الطلب {{number}} · {{branch}}",
				"itemsCount": "الأصناف: {{count}}",
				"noteMissing": "الطلب جاهز لكن سند التسليم لم يُنشأ بعد. حاول مرة أخرى.",
				"order": "الطلب",
				"preparing": "بدأ تجهيز الطلب",
				"print": {
					"button": "طباعة BL",
					"driver": "السائق",
					"receiver": "المستلم",
					"title": "سند التسليم",
					"warehouse": "أمين المستودع"
				},
				"qty": "الكمية",
				"startPreparing": "بدء التجهيز",
				"status": "الحالة",
				"subtitle": "جهّز الطلبات المعتمدة وأنشئ سندات التسليم وتابع حالتها",
				"toPrepare": "الطلبات قيد التجهيز",
				"tracking": "متابعة الحالة",
				"waitingPurchase": "بانتظار إنهاء طلب الشراء"
			},
			"errors": {
				"check": "قيمة غير صالحة: لا يمكن أن تكون الكمية سالبة أو أقل من الكمية المحجوزة.",
				"duplicate": "هذه القيمة مستخدمة بالفعل (يجب أن يكون رمز المنتج فريدًا).",
				"duplicateBl": "يوجد سند تسليم لهذا الطلب بالفعل.",
				"forbidden": "ليست لديك صلاحية تنفيذ هذا الإجراء.",
				"generic": "حدث خطأ غير متوقع. يُرجى المحاولة مرة أخرى.",
				"insufficientStock": "المخزون غير كافٍ لتجهيز هذا الطلب، لذا يبقى في حالته الحالية.",
				"listSeparator": "، ",
				"noShortage": "جميع الأصناف متوفرة، ولا حاجة إلى طلب شراء.",
				"purchasePending": "لم يكتمل طلب الشراء بعد.",
				"reasonRequired": "سبب الرفض مطلوب.",
				"shortage": "المخزون غير كافٍ لجميع الأصناف المطلوبة. أنشئ طلب شراء لتغطية النقص.",
				"shortageItem": "{{name}} (مطلوب {{requested}}، متوفر {{available}})",
				"stale": "تغيّرت حالة الطلب. حدّث الصفحة وحاول مرة أخرى.",
				"stockSaveFailed": "تم حفظ المنتج لكن تعذّر حفظ الكمية. افتح المنتج واحفظ الكمية مرة أخرى."
			},
			"inventory": {
				"active": "منتج نشط",
				"addProduct": "إضافة منتج",
				"available": "متوفر",
				"belowReserved": "لا يمكن أن تقل الكمية عن الكمية المحجوزة ({{reserved}}).",
				"defaultUnit": "قطعة",
				"editProduct": "تعديل المنتج",
				"empty": "لا توجد منتجات حتى الآن",
				"emptyBody": "أضف أول منتج لبدء متابعة المخزون.",
				"formHint": "بيانات المنتج وكميته في المستودع المركزي.",
				"inactive": "غير نشط",
				"invalidNumbers": "يجب أن تكون الكميات أرقامًا غير سالبة.",
				"list": "قائمة المنتجات",
				"low": "مخزون منخفض",
				"lowCount": "منتجات دون الحد الأدنى للمخزون",
				"minLevel": "الحد الأدنى للمخزون",
				"name": "اسم المنتج",
				"ok": "كافٍ",
				"outCount": "منتجات نفد مخزونها",
				"quantity": "الكمية في المخزون",
				"quantityShort": "الكمية",
				"requiredFields": "الاسم والرمز والوحدة مطلوبة.",
				"reserved": "محجوز",
				"reservedHint": "المحجوز حاليًا: {{reserved}}",
				"saved": "تم حفظ المنتج والمخزون",
				"sku": "الرمز (SKU)",
				"state": "الحالة",
				"subtitle": "المنتجات والكميات المتوفرة في المستودع المركزي",
				"totalProducts": "عدد المنتجات",
				"unit": "الوحدة"
			},
			"orders": {
				"approve": "اعتماد الطلب",
				"approved": "تم اعتماد الطلب",
				"availability": "التوفر",
				"available": "متوفر",
				"createPurchase": "إنشاء طلب شراء لتغطية النقص",
				"createdBy": "أنشأه: {{name}}",
				"empty": "لا توجد طلبات واردة",
				"emptyBody": "ستظهر هنا الطلبات التي يرسلها موظفو المكتب.",
				"enough": "متوفر",
				"missing": "الناقص {{qty}}",
				"newCount": "طلبات جديدة",
				"product": "المنتج",
				"purchaseCreated": "تم إنشاء طلب الشراء",
				"purchaseHint": "سيتم إنشاء طلب شراء للكميات الناقصة وستنتقل حالة الطلب إلى «بانتظار الشراء».",
				"purchaseNotes": "ملاحظات لمسؤول المشتريات (اختياري)",
				"purchaseTitle": "طلب شراء للطلب {{number}}",
				"reason": "سبب الرفض",
				"reject": "رفض الطلب",
				"rejectHint": "أدخل سبب الرفض؛ سيظهر في ملاحظات الطلب.",
				"rejectTitle": "رفض الطلب {{number}}",
				"rejected": "تم رفض الطلب",
				"rejectionNote": "سبب الرفض: {{reason}}",
				"requested": "المطلوب",
				"reviewCount": "قيد المراجعة",
				"reviewStarted": "بدأت مراجعة الطلب",
				"startReview": "بدء المراجعة",
				"subtitle": "راجع الطلبات المرسلة وتحقق من توفر الأصناف في المخزون"
			}
		}
	},
	"/src/locales/en.json": {
		app: {
			"name": "Smart Supply Chain",
			"subtitle": "Supply chain management platform",
			"short": "SC",
			"copyright": "© 2026 Smart Supply Chain. All rights reserved.",
			"workspace": "Workspace",
			"connected": "Connected to the system"
		},
		layout: {
			"brand": "Smart Supply Chain",
			"tagline": "Operations management",
			"groups": {
				"overview": "Overview",
				"operations": "Operations",
				"management": "Management"
			},
			"notifications": "Notifications",
			"profile": "My profile",
			"logout": "Log out",
			"language": "Language"
		},
		nav: {
			"overview": "Overview",
			"operations": "Operations",
			"management": "Management",
			"dashboard": "Dashboard",
			"notifications": "Notifications",
			"orderDetails": "Order details",
			"users": "Users",
			"branches": "Branches",
			"reports": "Reports",
			"officeOrders": "Orders",
			"newOrder": "New order",
			"incomingOrders": "Incoming orders",
			"inventory": "Inventory",
			"deliveryNotes": "Delivery notes",
			"purchaseRequests": "Purchase requests",
			"purchaseDetails": "Purchase request details",
			"branchDeliveries": "Deliveries",
			"forbidden": "Access denied",
			"collapse": "Collapse menu",
			"expand": "Expand menu",
			"menu": "Menu"
		},
		roles: {
			"admin": "General manager",
			"office_employee": "Office employee",
			"warehouse_manager": "Warehouse manager",
			"purchasing_officer": "Purchasing officer",
			"branch_manager": "Branch manager",
			"driver": "Driver"
		},
		pages: {
			"dashboardSubtitle": "Welcome, {{name}}",
			"dashboardEmpty": "No data to display yet",
			"dashboardEmptyBody": "Your workspace data will appear here.",
			"empty": "No records yet",
			"emptyBody": "Records will appear here once available.",
			"notificationsEmpty": "You're all caught up",
			"notificationsEmptyBody": "There are no new notifications at the moment.",
			"forbidden": "You don't have access",
			"forbiddenBody": "This page isn't available for your current role.",
			"subtitle": "{{role}} workspace",
			"breadcrumb": "Home"
		},
		common: {
			"search": "Search…",
			"all": "All",
			"previous": "Previous",
			"next": "Next",
			"page": "Page {{page}} of {{total}}",
			"cancel": "Cancel",
			"confirm": "Confirm",
			"save": "Save changes",
			"saving": "Saving…",
			"close": "Close",
			"loading": "Loading…",
			"error": "Unable to load data. Please try again.",
			"retry": "Retry",
			"noResults": "No results",
			"filter": "Filter",
			"profile": "Profile",
			"logout": "Log out",
			"fullName": "Full name",
			"phone": "Phone number",
			"saved": "Changes saved",
			"account": "Account",
			"today": "Today",
			"readAll": "Mark all as read",
			"unread": "Unread",
			"logoutError": "Unable to log out. Please try again."
		},
		status: {
			"draft": "Draft",
			"sent": "Sent",
			"under_review": "Under review",
			"approved": "Approved",
			"awaiting_purchase": "Awaiting purchase",
			"preparing": "In preparation",
			"ready_for_delivery": "Ready for delivery",
			"assigned_to_driver": "Assigned to driver",
			"in_delivery": "In delivery",
			"delivered": "Delivered",
			"rejected": "Rejected",
			"cancelled": "Cancelled",
			"pending": "Pending",
			"in_progress": "In progress",
			"purchased": "Purchased",
			"assigned": "Assigned",
			"in_transit": "In transit",
			"failed": "Delivery failed"
		},
		admin: {
			"branches": {
				"add": "Add branch",
				"confirm": {
					"deactivateBody": "Do you want to deactivate this branch? You can reactivate it later.",
					"deactivateTitle": "Deactivate branch"
				},
				"edit": "Edit branch",
				"empty": {
					"body": "Start by adding your first branch.",
					"title": "No branches yet"
				},
				"fields": {
					"address": "Address",
					"name": "Branch name"
				},
				"list": "Branch list",
				"subtitle": "Manage company branches and their contact details",
				"toast": {
					"activated": "Branch activated",
					"created": "Branch added",
					"deactivated": "Branch deactivated",
					"saveFailed": "Unable to save the branch. Please try again.",
					"updated": "Branch updated"
				}
			},
			"common": {
				"actions": "Actions",
				"activate": "Activate",
				"active": "Active",
				"deactivate": "Deactivate",
				"edit": "Edit",
				"errorBody": "Check your connection and try again.",
				"inactive": "Inactive",
				"required": "This field is required",
				"status": "Status"
			},
			"reports": {
				"action": { "statusChanged": "Status change" },
				"activityLog": "Activity log",
				"charts": {
					"byBranch": "Orders by branch",
					"byDay": "Daily orders over the last 30 days",
					"byStatus": "Orders by status"
				},
				"columns": {
					"action": "Action",
					"change": "Status change",
					"date": "Date",
					"entity": "Entity",
					"user": "User"
				},
				"empty": {
					"body": "Statistics and charts will appear as soon as orders are created.",
					"title": "No orders yet"
				},
				"entity": {
					"deliveryNotes": "Delivery notes",
					"orders": "Orders",
					"purchaseRequests": "Purchase requests"
				},
				"logEmpty": {
					"body": "Status changes for orders, purchases and deliveries will appear here.",
					"title": "No activity recorded"
				},
				"ordersCount": "Number of orders",
				"overview": "Orders summary",
				"stats": {
					"delivered": "Delivered",
					"inProgress": "In progress",
					"rejectedCancelled": "Rejected / cancelled",
					"total": "Total orders"
				},
				"subtitle": "Overview of orders and the system activity log",
				"unknownBranch": "Unknown branch"
			},
			"users": {
				"add": "Add user",
				"confirm": {
					"deactivateBody": "This user will no longer be able to access the system. You can reactivate them later.",
					"deactivateTitle": "Deactivate user"
				},
				"edit": "Edit user",
				"empty": {
					"body": "Start by adding your first user.",
					"title": "No users yet"
				},
				"errors": {
					"createFailed": "Unable to create the user",
					"emailTaken": "This email address is already in use",
					"loadFailed": "Unable to load users",
					"passwordInvalid": "Invalid password",
					"selfDeactivate": "You can't deactivate your own account",
					"selfRestricted": "You can't deactivate your own account or change your role",
					"statusUpdateFailed": "Unable to update the user's status",
					"unauthorized": "You're not authorized to perform this action",
					"updateFailed": "Unable to update the user"
				},
				"fields": {
					"branch": "Branch",
					"email": "Email",
					"password": "Password",
					"role": "Role"
				},
				"list": "User list",
				"noBranch": "No branch",
				"selfNote": "You can't change your own role or deactivate your own account.",
				"subtitle": "Manage user accounts, roles and branches",
				"toast": {
					"activated": "User activated",
					"created": "User added",
					"deactivated": "User deactivated",
					"saveFailed": "Unable to save the user. Please try again.",
					"updated": "User updated"
				},
				"validation": {
					"emailInvalid": "Invalid email address",
					"passwordShort": "Password must be at least 8 characters long"
				}
			}
		},
		auth: {
			"login": {
				"brandName": "Smart Supply Chain",
				"badge": "Smart, integrated management",
				"heroTitle": "Control your supply chain",
				"heroHighlight": "from one place.",
				"heroDescription": "A unified platform for managing orders, stock, purchasing and deliveries, with real-time tracking of all operations.",
				"features": {
					"inventory": {
						"title": "Inventory management",
						"desc": "Track products and quantities"
					},
					"orders": {
						"title": "Order management",
						"desc": "Full tracking of the order lifecycle"
					},
					"delivery": {
						"title": "Delivery management",
						"desc": "Organize and track deliveries"
					},
					"security": {
						"title": "Secure access",
						"desc": "Access permissions based on user role"
					}
				},
				"mobileTitle": "Smart Supply Chain platform",
				"welcomeTitle": "Welcome back",
				"welcomeSubtitle": "Enter your account details to access the dashboard and manage your operations.",
				"cardTitle": "Log in",
				"cardDescription": "Use your email and password",
				"email": "Email",
				"password": "Password",
				"showPassword": "Show password",
				"hidePassword": "Hide password",
				"submit": "Log in",
				"submitting": "Logging in...",
				"secureNote": "Secure access for authorized users only",
				"errors": {
					"invalidCredentials": "Incorrect email or password",
					"notAuthorized": "This account isn't authorized to access the platform"
				}
			},
			"profile": {
				"title": "Profile",
				"description": "You can edit only your name and phone number.",
				"fullName": "Full name",
				"phone": "Phone number",
				"nameRequired": "Full name is required",
				"saved": "Changes saved",
				"saveError": "Unable to save changes. Please try again."
			}
		},
		branch: {
			"approved": "The delivery note has been approved and assigned to the driver",
			"bl": {
				"appName": "Smart Supply Chain",
				"branch": "Branch",
				"date": "Date",
				"driver": "Driver",
				"noItems": "No items",
				"notes": "Notes",
				"order": "Order number",
				"preview": "Delivery note",
				"print": "Print BL",
				"product": "Item",
				"quantity": "Quantity",
				"signDriver": "Driver's signature",
				"signReceiver": "Receiver's signature",
				"sku": "SKU",
				"status": "Status",
				"title": "Delivery note",
				"unit": "Unit",
				"view": "View / print"
			},
			"columns": {
				"bl": "BL number",
				"branch": "Branch",
				"date": "Date",
				"driver": "Driver",
				"order": "Order",
				"status": "Status"
			},
			"empty": "No delivery notes",
			"emptyBody": "Delivery notes will appear here when the warehouse manager sends them to your branch.",
			"errors": {
				"denied": "You don't have permission to approve this delivery note.",
				"generic": "An unexpected error occurred. Please try again.",
				"statusChanged": "The status of the delivery note has changed. Refresh the page."
			},
			"listTitle": "Delivery notes",
			"review": {
				"approve": "Approve and assign to driver",
				"body": "Review the items, choose the driver, then approve the delivery note.",
				"chooseDriver": "Select driver",
				"driver": "Driver",
				"driversError": "Unable to load the list of drivers.",
				"noDrivers": "No drivers are currently available.",
				"open": "Review and approve",
				"title": "Review delivery note"
			},
			"stats": {
				"delivered": "Delivered",
				"onTheWay": "Assigned / in transit",
				"review": "Awaiting approval"
			},
			"subtitle": "Review your branch's delivery notes, choose the driver, then approve them."
		},
		dashboard: {
			"states": {
				"error": "Unable to load data. Please try again.",
				"retry": "Retry"
			},
			"columns": {
				"orderNumber": "Order number",
				"branch": "Branch",
				"status": "Status",
				"date": "Date",
				"purchaseOrder": "Linked order",
				"blNumber": "BL number"
			},
			"stats": {
				"totalOrders": "Total orders",
				"openOrders": "Orders in progress",
				"deliveredOrders": "Delivered orders",
				"openPurchases": "Open purchase requests",
				"newIncoming": "New incoming orders",
				"underReview": "Under review",
				"awaitingPurchase": "Awaiting purchase",
				"preparing": "In preparation",
				"readyDetail": "Ready for delivery: {{count}}",
				"drafts": "Drafts",
				"inProgressOrders": "In progress",
				"rejectedOrders": "Rejected orders",
				"pendingRequests": "New purchase requests",
				"inProgressRequests": "In progress",
				"purchasedRequests": "Purchased",
				"awaitingApproval": "Awaiting your approval",
				"approvedNotes": "Approved",
				"onTheWay": "Assigned / in transit",
				"deliveredNotes": "Delivered"
			},
			"sections": {
				"ordersByStatus": "Orders by status (last 30 days)",
				"ordersPerDay": "Orders over the last 7 days",
				"recentOrders": "Recent orders",
				"pendingIncoming": "Incoming orders awaiting review",
				"myOrders": "My orders",
				"openRequests": "Open purchase requests",
				"deliveries": "Delivery notes"
			},
			"charts": { "ordersCount": "Number of orders" }
		},
		notifications: {
			"header": {
				"center": "Notification center",
				"title": "Notifications",
				"subtitle": "Stay up to date with the latest updates and system activity.",
				"markAllRead": "Mark all as read"
			},
			"summary": {
				"total": "Total notifications",
				"unread": "Unread"
			},
			"list": {
				"title": "All notifications",
				"count": "Notifications: {{count}}",
				"loading": "Loading notifications...",
				"newBadge": "• New"
			},
			"empty": {
				"title": "No notifications",
				"description": "New updates and activity will appear here."
			}
		},
		events: {
			"newOrder": "New order",
			"newOrderBody": "A new order has been submitted and is awaiting review",
			"newPurchase": "New purchase request",
			"newPurchaseBody": "A new purchase request has been created and is awaiting processing",
			"lowStock": "Alert: low stock",
			"lowStockBody": "The stock of a product has fallen below the minimum level",
			"deliveryAssigned": "Delivery order assigned",
			"deliveryAssignedBody": "A driver has been assigned to a new delivery order",
			"orderApproved": "Your order has been approved",
			"orderApprovedBody": "The warehouse manager has approved your order. It is now being prepared",
			"orderRejected": "Your order has been rejected",
			"orderRejectedBody": "The warehouse manager has rejected your order. Please check the order notes",
			"orderAssigned": "Your order has been assigned to a driver",
			"orderAssignedBody": "A driver has been assigned to deliver your order",
			"orderInDelivery": "Your order is out for delivery",
			"orderInDeliveryBody": "Your order is on its way for delivery",
			"orderDelivered": "Order delivered",
			"orderDeliveredBody": "Your order has been successfully delivered",
			"orderCancelled": "Order cancelled",
			"orderCancelledBody": "An order that was being processed has been cancelled",
			"purchaseCompleted": "Purchase request completed",
			"purchaseCompletedBody": "The missing products have been purchased and the stock has been updated",
			"purchaseCancelled": "Purchase request cancelled",
			"purchaseCancelledBody": "The purchase request has been cancelled. Please check the order",
			"newDeliveryNote": "New delivery note",
			"newDeliveryNoteBody": "A new delivery note is awaiting your review and driver assignment",
			"deliveryFailed": "Delivery failed",
			"deliveryFailedBody": "The delivery of an order has failed"
		},
		orders: {
			"actions": {
				"cancel": "Cancel order",
				"delete": "Delete draft",
				"edit": "Edit",
				"send": "Send order"
			},
			"confirm": {
				"cancelBody": "Are you sure you want to cancel this order? This action can't be undone.",
				"cancelTitle": "Cancel order",
				"deleteBody": "The draft and its items will be permanently deleted. Do you want to continue?",
				"deleteTitle": "Delete draft"
			},
			"details": {
				"historySubtitle": "Log of edits and actions performed on the order",
				"historyTitle": "Status change history",
				"itemsSubtitle": "Products and quantities requested",
				"itemsTitle": "Order items",
				"notFound": "The order doesn't exist or you aren't authorized to access it",
				"overviewSubtitle": "Key information and order status",
				"overviewTitle": "Order overview",
				"relatedSubtitle": "Details of operations linked to this order",
				"relatedTitle": "Related information",
				"subtitle": "Track the order's status and items",
				"timelineSubtitle": "Order progress stages"
			},
			"edit": {
				"description": "Edit the notes and requested items.",
				"footerNote": "Changes to the draft won't be saved until you click the Save button.",
				"itemsHint": "Manage the requested products and quantities",
				"itemsTitle": "Order items",
				"notesHint": "Add extra details or instructions for the order",
				"notesPlaceholder": "Write your notes here...",
				"notesTitle": "Order notes",
				"title": "Edit draft"
			},
			"editor": {
				"addItem": "Add item",
				"empty": "No items added",
				"emptyHint": "Start by adding products to the order",
				"itemNumber": "Item {{number}}",
				"productPlaceholder": "Select a product",
				"removeItem": "Delete item",
				"subtitle": "Select the products and quantities requested",
				"title": "Order items"
			},
			"errorState": {
				"body": "An error occurred while connecting to the server.",
				"retry": "Retry",
				"title": "Unable to load data. Please try again."
			},
			"errors": {
				"deleteBlocked": "Unable to delete the order: you don't have permission, or it's no longer a draft.",
				"noItems": "An order with no items can't be sent.",
				"notDraft": "The order is no longer a draft, so it can't be edited.",
				"updateBlocked": "Unable to update the order: its status has changed or you don't have permission."
			},
			"fields": {
				"availableQty": "Available quantity",
				"branch": "Branch",
				"createdAt": "Created on",
				"creator": "Created by",
				"notes": "Notes",
				"orderNumber": "Order number",
				"product": "Product",
				"quantity": "Quantity",
				"requestedQty": "Requested quantity",
				"sku": "SKU",
				"status": "Status",
				"unit": "Unit"
			},
			"history": {
				"by": "By",
				"date": "Date",
				"empty": "No status changes recorded",
				"footer": "Order activity log",
				"from": "Previous status",
				"subtitle": "Track all changes made to the order",
				"title": "Status change history",
				"to": "New status"
			},
			"items": {
				"empty": "There are no items in this order",
				"footer": "Order item details",
				"subtitle": "Product and quantity details",
				"title": "Order items"
			},
			"related": {
				"deliveries": "Delivery notes",
				"deliverySubtitle": "History of deliveries linked to this order",
				"loadFailed": "Unable to load data. Please try again.",
				"none": "No linked records.",
				"purchaseRequest": "Purchase request",
				"purchaseSubtitle": "Purchase requests generated from this order",
				"purchases": "Linked purchase requests"
			},
			"timeline": {
				"awaitingPurchase": "The order is waiting for the missing items to be purchased.",
				"cancelled": "This order has been cancelled.",
				"footer": "Track order stages",
				"rejected": "This order has been rejected and will not proceed any further.",
				"statusNotice": "Order status update",
				"subtitle": "Order processing stages and current status",
				"title": "Order progress"
			},
			"toast": {
				"actionFailed": "Unable to perform the action",
				"cancelled": "Order cancelled",
				"deleted": "Draft deleted",
				"sent": "Order sent",
				"updateFailed": "Unable to save changes",
				"updated": "Order changes saved"
			},
			"validation": {
				"badQty": "Quantity must be greater than zero.",
				"duplicate": "The same product can't appear twice in an order.",
				"noItems": "Add at least one item.",
				"noProduct": "Select a product on each line."
			}
		},
		office: {
			"newOrder": {
				"errors": { "noBranch": "Select a branch." },
				"toast": {
					"savedNotSent": "The order was saved as a draft but could not be sent. Send it from the details page.",
					"sent": "Order sent",
					"savedDraft": "Order saved as draft",
					"createFailed": "Unable to create the order. No data was saved."
				},
				"subtitle": "Select the branch and the products requested",
				"details": "Order information",
				"fields": {
					"branch": "Branch",
					"notes": "Notes"
				},
				"placeholders": { "branch": "Select a branch" },
				"items": "Order products",
				"actions": {
					"saveDraft": "Save as draft",
					"send": "Send order"
				}
			},
			"orders": {
				"columns": {
					"orderNumber": "Order number",
					"branch": "Branch",
					"status": "Status",
					"itemsCount": "Number of products",
					"createdAt": "Created on"
				},
				"actions": {
					"view": "View",
					"newOrder": "New order"
				},
				"subtitle": "Create orders and track their status",
				"stats": {
					"total": "Total orders",
					"drafts": "Drafts",
					"inProgress": "In progress",
					"delivered": "Delivered"
				},
				"empty": {
					"title": "No orders yet",
					"description": "Start by creating an order and sending it to the warehouse."
				}
			}
		},
		purchasing: {
			"subtitle": "Track purchase requests and enter the quantities purchased and their prices.",
			"listTitle": "Purchase request list",
			"requestsCount": "Purchase requests: {{count}}",
			"empty": "No purchase requests",
			"emptyBody": "Purchase requests created by the warehouse manager will appear here.",
			"open": "Open request",
			"back": "Back to purchase requests",
			"notFound": "Purchase request not found",
			"notFoundBody": "The request may have been deleted, or you may not have permission to view it.",
			"cancel": "Cancel request",
			"cancelled": "Purchase request cancelled",
			"detailsSubtitle": "Enter the quantity purchased and the unit price for each item, then complete the purchase to update stock.",
			"detailsTitle": "Purchase request details",
			"detailsHint": "Request information, its status and the linked order",
			"itemsTitle": "Purchase request items",
			"itemsHint": "Enter purchased quantities and unit prices",
			"noItems": "There are no items in this request",
			"saved": "Progress saved",
			"saveProgress": "Save progress",
			"complete": "Complete purchase",
			"completed": "Purchase completed and stock updated",
			"readOnly": "This request is closed and can no longer be edited.",
			"actionsHint": "Save progress to keep the quantities and prices entered, or complete the purchase to update stock.",
			"columns": {
				"order": "Order",
				"branch": "Branch",
				"items": "Number of items",
				"status": "Status",
				"date": "Created on"
			},
			"stats": {
				"pending": "Awaiting start",
				"inProgress": "In progress",
				"purchased": "Purchased"
			},
			"info": {
				"status": "Purchase request status",
				"order": "Order",
				"orderStatus": "Order status",
				"branch": "Branch",
				"created": "Created on",
				"notes": "Notes"
			},
			"cancelConfirm": {
				"title": "Cancel purchase request",
				"body": "The purchase request will be cancelled and can no longer be edited. Do you want to continue?"
			},
			"confirm": {
				"title": "Confirm purchase completion",
				"body": "The following quantities will be added to central warehouse stock, and the request can no longer be edited.",
				"listTitle": "Items to be recorded",
				"short": "Warning: {{count}} of the items have a quantity below the requested quantity.",
				"action": "Confirm and complete"
			},
			"errors": {
				"statusChanged": "The purchase request is no longer open for editing. Refresh the page.",
				"denied": "You don't have permission to edit this request.",
				"generic": "An unexpected error occurred. Please try again.",
				"invalidNumber": "Enter a valid number (0 or more)",
				"priceRequired": "Enter the unit price",
				"fixFields": "Correct the highlighted fields and try again.",
				"noQuantity": "Enter a purchased quantity for at least one item."
			},
			"items": {
				"count": "Number of items",
				"heading": "Request items",
				"product": "Item",
				"required": "Requested quantity",
				"stock": "Current stock",
				"purchased": "Quantity purchased",
				"unitPrice": "Unit price",
				"total": "Total",
				"grandTotal": "Total purchase cost",
				"short": "Below requested quantity",
				"editHint": "Enter the actual quantities and prices for each item",
				"viewHint": "Item details and recorded quantities",
				"editable": "Editable"
			}
		},
		warehouse: {
			"delivery": {
				"blNumber": "BL number",
				"branch": "Branch",
				"branchManager": "Branch manager",
				"create": "Create BL",
				"createHint": "Make sure the following items are prepared. The delivery note will be sent to the branch manager for review.",
				"createTitle": "Create a delivery note for order {{number}}",
				"created": "Delivery note created",
				"createdAt": "Created on",
				"createdBy": "Created by",
				"details": "Details",
				"driver": "Driver",
				"empty": "No delivery notes yet",
				"emptyBody": "Delivery notes will appear here once orders are prepared.",
				"forOrder": "Order {{number}} · {{branch}}",
				"itemsCount": "Items: {{count}}",
				"noteMissing": "The order is ready, but its delivery note hasn't been created yet. Please try again.",
				"order": "Order",
				"preparing": "Order preparation started",
				"print": {
					"button": "Print BL",
					"driver": "Driver",
					"receiver": "Receiver",
					"title": "Delivery note",
					"warehouse": "Warehouse keeper"
				},
				"qty": "Quantity",
				"startPreparing": "Start preparation",
				"status": "Status",
				"subtitle": "Prepare approved orders, create delivery notes and track their status",
				"toPrepare": "Orders in preparation",
				"tracking": "Status tracking",
				"waitingPurchase": "Awaiting completion of the purchase request"
			},
			"errors": {
				"check": "Invalid value: quantity can't be negative or lower than the reserved quantity.",
				"duplicate": "This value is already in use (the product code must be unique).",
				"duplicateBl": "A delivery note already exists for this order.",
				"forbidden": "You don't have permission to perform this action.",
				"generic": "An unexpected error occurred. Please try again.",
				"insufficientStock": "Stock is insufficient to prepare this order, so it remains in its current status.",
				"listSeparator": ", ",
				"noShortage": "All items are available, so no purchase request is needed.",
				"purchasePending": "The purchase request hasn't been completed yet.",
				"reasonRequired": "A rejection reason is required.",
				"shortage": "Stock is insufficient for all the requested items. Create a purchase request to cover the shortfall.",
				"shortageItem": "{{name}} (requested {{requested}}, available {{available}})",
				"stale": "The order's status has changed. Refresh the page and try again.",
				"stockSaveFailed": "The product was saved, but the quantity could not be saved. Open the product and save the quantity again."
			},
			"inventory": {
				"active": "Active product",
				"addProduct": "Add product",
				"available": "Available",
				"belowReserved": "Quantity can't be lower than the reserved quantity ({{reserved}}).",
				"defaultUnit": "Piece",
				"editProduct": "Edit product",
				"empty": "No products yet",
				"emptyBody": "Add your first product to start tracking stock.",
				"formHint": "Product details and its quantity in the central warehouse.",
				"inactive": "Inactive",
				"invalidNumbers": "Quantities must be non-negative numbers.",
				"list": "Product list",
				"low": "Low stock",
				"lowCount": "Products below minimum stock level",
				"minLevel": "Minimum stock level",
				"name": "Product name",
				"ok": "Sufficient",
				"outCount": "Out-of-stock products",
				"quantity": "Quantity in stock",
				"quantityShort": "Quantity",
				"requiredFields": "Name, code and unit are required.",
				"reserved": "Reserved",
				"reservedHint": "Currently reserved: {{reserved}}",
				"saved": "Product and stock saved",
				"sku": "Code (SKU)",
				"state": "Status",
				"subtitle": "Products and quantities available in the central warehouse",
				"totalProducts": "Number of products",
				"unit": "Unit"
			},
			"orders": {
				"approve": "Approve order",
				"approved": "Order approved",
				"availability": "Availability",
				"available": "Available",
				"createPurchase": "Create purchase request to cover the shortfall",
				"createdBy": "Created by: {{name}}",
				"empty": "No incoming orders",
				"emptyBody": "Orders sent by office employees will appear here.",
				"enough": "Available",
				"missing": "Short by {{qty}}",
				"newCount": "New orders",
				"product": "Product",
				"purchaseCreated": "Purchase request created",
				"purchaseHint": "A purchase request will be created for the missing quantities, and the order status will change to \"Awaiting purchase\".",
				"purchaseNotes": "Notes for the purchasing officer (optional)",
				"purchaseTitle": "Purchase request for order {{number}}",
				"reason": "Rejection reason",
				"reject": "Reject order",
				"rejectHint": "Enter the rejection reason; it will appear in the order notes.",
				"rejectTitle": "Reject order {{number}}",
				"rejected": "Order rejected",
				"rejectionNote": "Rejection reason: {{reason}}",
				"requested": "Requested",
				"reviewCount": "Under review",
				"reviewStarted": "Order review started",
				"startReview": "Start review",
				"subtitle": "Review submitted orders and check item availability in stock"
			}
		}
	},
	"/src/locales/fr.json": {
		app: {
			"name": "Smart Supply Chain",
			"subtitle": "Plateforme de gestion de la chaîne d'approvisionnement",
			"short": "SC",
			"copyright": "© 2026 Smart Supply Chain. Tous droits réservés.",
			"workspace": "Espace de travail",
			"connected": "Connecté au système"
		},
		layout: {
			"brand": "Smart Supply Chain",
			"tagline": "Gestion des opérations",
			"groups": {
				"overview": "Vue d'ensemble",
				"operations": "Opérations",
				"management": "Gestion"
			},
			"notifications": "Notifications",
			"profile": "Mon profil",
			"logout": "Se déconnecter",
			"language": "Langue"
		},
		nav: {
			"overview": "Vue d'ensemble",
			"operations": "Opérations",
			"management": "Gestion",
			"dashboard": "Tableau de bord",
			"notifications": "Notifications",
			"orderDetails": "Détails de la commande",
			"users": "Utilisateurs",
			"branches": "Succursales",
			"reports": "Rapports",
			"officeOrders": "Commandes",
			"newOrder": "Nouvelle commande",
			"incomingOrders": "Commandes reçues",
			"inventory": "Inventaire",
			"deliveryNotes": "Bons de livraison",
			"purchaseRequests": "Demandes d'achat",
			"purchaseDetails": "Détails de la demande d'achat",
			"branchDeliveries": "Livraisons",
			"forbidden": "Accès refusé",
			"collapse": "Réduire le menu",
			"expand": "Développer le menu",
			"menu": "Menu"
		},
		roles: {
			"admin": "Directeur général",
			"office_employee": "Employé de bureau",
			"warehouse_manager": "Responsable d'entrepôt",
			"purchasing_officer": "Responsable des achats",
			"branch_manager": "Responsable de succursale",
			"driver": "Chauffeur"
		},
		pages: {
			"dashboardSubtitle": "Bienvenue, {{name}}",
			"dashboardEmpty": "Aucune donnée à afficher pour le moment",
			"dashboardEmptyBody": "Les données de votre espace de travail s'afficheront ici.",
			"empty": "Aucun enregistrement pour le moment",
			"emptyBody": "Les enregistrements s'afficheront ici dès qu'ils seront disponibles.",
			"notificationsEmpty": "Vous êtes à jour",
			"notificationsEmptyBody": "Aucune nouvelle notification pour le moment.",
			"forbidden": "Vous n'avez pas accès à cette page",
			"forbiddenBody": "Cette page n'est pas disponible pour votre rôle actuel.",
			"subtitle": "Espace de travail\xA0: {{role}}",
			"breadcrumb": "Accueil"
		},
		common: {
			"search": "Rechercher…",
			"all": "Tout",
			"previous": "Précédent",
			"next": "Suivant",
			"page": "Page {{page}} sur {{total}}",
			"cancel": "Annuler",
			"confirm": "Confirmer",
			"save": "Enregistrer les modifications",
			"saving": "Enregistrement…",
			"close": "Fermer",
			"loading": "Chargement…",
			"error": "Impossible de charger les données. Veuillez réessayer.",
			"retry": "Réessayer",
			"noResults": "Aucun résultat",
			"filter": "Filtrer",
			"profile": "Profil",
			"logout": "Se déconnecter",
			"fullName": "Nom complet",
			"phone": "Numéro de téléphone",
			"saved": "Modifications enregistrées",
			"account": "Compte",
			"today": "Aujourd'hui",
			"readAll": "Tout marquer comme lu",
			"unread": "Non lu",
			"logoutError": "Impossible de se déconnecter. Veuillez réessayer."
		},
		status: {
			"draft": "Brouillon",
			"sent": "Envoyé",
			"under_review": "En cours d'examen",
			"approved": "Approuvé",
			"awaiting_purchase": "En attente d'achat",
			"preparing": "En préparation",
			"ready_for_delivery": "Prêt pour la livraison",
			"assigned_to_driver": "Affecté au chauffeur",
			"in_delivery": "En cours de livraison",
			"delivered": "Livré",
			"rejected": "Refusé",
			"cancelled": "Annulé",
			"pending": "En attente",
			"in_progress": "En cours",
			"purchased": "Acheté",
			"assigned": "Affecté",
			"in_transit": "En transit",
			"failed": "Échec de la livraison"
		},
		admin: {
			"branches": {
				"add": "Ajouter une succursale",
				"confirm": {
					"deactivateBody": "Voulez-vous désactiver cette succursale\xA0? Vous pourrez la réactiver plus tard.",
					"deactivateTitle": "Désactiver la succursale"
				},
				"edit": "Modifier la succursale",
				"empty": {
					"body": "Commencez par ajouter votre première succursale.",
					"title": "Aucune succursale pour le moment"
				},
				"fields": {
					"address": "Adresse",
					"name": "Nom de la succursale"
				},
				"list": "Liste des succursales",
				"subtitle": "Gérez les succursales de l'entreprise et leurs coordonnées",
				"toast": {
					"activated": "Succursale activée",
					"created": "Succursale ajoutée",
					"deactivated": "Succursale désactivée",
					"saveFailed": "Impossible d'enregistrer la succursale. Veuillez réessayer.",
					"updated": "Succursale mise à jour"
				}
			},
			"common": {
				"actions": "Actions",
				"activate": "Activer",
				"active": "Actif",
				"deactivate": "Désactiver",
				"edit": "Modifier",
				"errorBody": "Vérifiez votre connexion, puis réessayez.",
				"inactive": "Inactif",
				"required": "Ce champ est obligatoire",
				"status": "Statut"
			},
			"reports": {
				"action": { "statusChanged": "Changement de statut" },
				"activityLog": "Journal d'activité",
				"charts": {
					"byBranch": "Commandes par succursale",
					"byDay": "Commandes par jour sur les 30 derniers jours",
					"byStatus": "Commandes par statut"
				},
				"columns": {
					"action": "Action",
					"change": "Changement de statut",
					"date": "Date",
					"entity": "Entité",
					"user": "Utilisateur"
				},
				"empty": {
					"body": "Les statistiques et les graphiques s'afficheront dès que des commandes seront créées.",
					"title": "Aucune commande pour le moment"
				},
				"entity": {
					"deliveryNotes": "Bons de livraison",
					"orders": "Commandes",
					"purchaseRequests": "Demandes d'achat"
				},
				"logEmpty": {
					"body": "Les changements de statut des commandes, des achats et des livraisons s'afficheront ici.",
					"title": "Aucune activité enregistrée"
				},
				"ordersCount": "Nombre de commandes",
				"overview": "Résumé des commandes",
				"stats": {
					"delivered": "Livrées",
					"inProgress": "En cours",
					"rejectedCancelled": "Refusées / annulées",
					"total": "Total des commandes"
				},
				"subtitle": "Vue d'ensemble des commandes et journal d'activité du système",
				"unknownBranch": "Succursale inconnue"
			},
			"users": {
				"add": "Ajouter un utilisateur",
				"confirm": {
					"deactivateBody": "Cet utilisateur ne pourra plus accéder au système. Vous pourrez le réactiver plus tard.",
					"deactivateTitle": "Désactiver l'utilisateur"
				},
				"edit": "Modifier l'utilisateur",
				"empty": {
					"body": "Commencez par ajouter votre premier utilisateur.",
					"title": "Aucun utilisateur pour le moment"
				},
				"errors": {
					"createFailed": "Impossible de créer l'utilisateur",
					"emailTaken": "Cette adresse e-mail est déjà utilisée",
					"loadFailed": "Impossible de charger les utilisateurs",
					"passwordInvalid": "Mot de passe invalide",
					"selfDeactivate": "Vous ne pouvez pas désactiver votre propre compte",
					"selfRestricted": "Vous ne pouvez pas désactiver votre propre compte ni modifier votre rôle",
					"statusUpdateFailed": "Impossible de mettre à jour le statut de l'utilisateur",
					"unauthorized": "Vous n'êtes pas autorisé à effectuer cette opération",
					"updateFailed": "Impossible de mettre à jour l'utilisateur"
				},
				"fields": {
					"branch": "Succursale",
					"email": "E-mail",
					"password": "Mot de passe",
					"role": "Rôle"
				},
				"list": "Liste des utilisateurs",
				"noBranch": "Aucune succursale",
				"selfNote": "Vous ne pouvez pas modifier votre propre rôle ni désactiver votre propre compte.",
				"subtitle": "Gérez les comptes utilisateurs, leurs rôles et leurs succursales",
				"toast": {
					"activated": "Utilisateur activé",
					"created": "Utilisateur ajouté",
					"deactivated": "Utilisateur désactivé",
					"saveFailed": "Impossible d'enregistrer l'utilisateur. Veuillez réessayer.",
					"updated": "Utilisateur mis à jour"
				},
				"validation": {
					"emailInvalid": "Adresse e-mail invalide",
					"passwordShort": "Le mot de passe doit contenir au moins 8 caractères"
				}
			}
		},
		auth: {
			"login": {
				"brandName": "Smart Supply Chain",
				"badge": "Gestion intelligente et intégrée",
				"heroTitle": "Pilotez votre chaîne d'approvisionnement",
				"heroHighlight": "depuis un seul endroit.",
				"heroDescription": "Une plateforme unifiée pour gérer les commandes, le stock, les achats et les livraisons, avec un suivi en temps réel de toutes les opérations.",
				"features": {
					"inventory": {
						"title": "Gestion de l'inventaire",
						"desc": "Suivez les produits et les quantités"
					},
					"orders": {
						"title": "Gestion des commandes",
						"desc": "Suivi complet du cycle de vie des commandes"
					},
					"delivery": {
						"title": "Gestion des livraisons",
						"desc": "Organisez et suivez les livraisons"
					},
					"security": {
						"title": "Accès sécurisé",
						"desc": "Autorisations d'accès selon le rôle de l'utilisateur"
					}
				},
				"mobileTitle": "Plateforme Smart Supply Chain",
				"welcomeTitle": "Bon retour",
				"welcomeSubtitle": "Saisissez les informations de votre compte pour accéder au tableau de bord et gérer vos opérations.",
				"cardTitle": "Connexion",
				"cardDescription": "Utilisez votre e-mail et votre mot de passe",
				"email": "E-mail",
				"password": "Mot de passe",
				"showPassword": "Afficher le mot de passe",
				"hidePassword": "Masquer le mot de passe",
				"submit": "Se connecter",
				"submitting": "Connexion en cours...",
				"secureNote": "Accès sécurisé réservé aux utilisateurs autorisés",
				"errors": {
					"invalidCredentials": "E-mail ou mot de passe incorrect",
					"notAuthorized": "Ce compte n'est pas autorisé à accéder à la plateforme"
				}
			},
			"profile": {
				"title": "Profil",
				"description": "Vous pouvez modifier uniquement votre nom et votre numéro de téléphone.",
				"fullName": "Nom complet",
				"phone": "Numéro de téléphone",
				"nameRequired": "Le nom complet est obligatoire",
				"saved": "Modifications enregistrées",
				"saveError": "Impossible d'enregistrer les modifications. Veuillez réessayer."
			}
		},
		branch: {
			"approved": "Le bon de livraison a été approuvé et affecté au chauffeur",
			"bl": {
				"appName": "Smart Supply Chain",
				"branch": "Succursale",
				"date": "Date",
				"driver": "Chauffeur",
				"noItems": "Aucun article",
				"notes": "Remarques",
				"order": "Numéro de commande",
				"preview": "Bon de livraison",
				"print": "Imprimer le BL",
				"product": "Article",
				"quantity": "Quantité",
				"signDriver": "Signature du chauffeur",
				"signReceiver": "Signature du destinataire",
				"sku": "SKU",
				"status": "Statut",
				"title": "Bon de livraison",
				"unit": "Unité",
				"view": "Afficher / imprimer"
			},
			"columns": {
				"bl": "Numéro BL",
				"branch": "Succursale",
				"date": "Date",
				"driver": "Chauffeur",
				"order": "Commande",
				"status": "Statut"
			},
			"empty": "Aucun bon de livraison",
			"emptyBody": "Les bons de livraison s'afficheront ici lorsque le responsable d'entrepôt les enverra à votre succursale.",
			"errors": {
				"denied": "Vous n'avez pas l'autorisation d'approuver ce bon de livraison.",
				"generic": "Une erreur inattendue s'est produite. Veuillez réessayer.",
				"statusChanged": "Le statut du bon de livraison a changé. Actualisez la page."
			},
			"listTitle": "Bons de livraison",
			"review": {
				"approve": "Approuver et affecter au chauffeur",
				"body": "Examinez les articles, choisissez le chauffeur, puis approuvez le bon de livraison.",
				"chooseDriver": "Choisir le chauffeur",
				"driver": "Chauffeur",
				"driversError": "Impossible de charger la liste des chauffeurs.",
				"noDrivers": "Aucun chauffeur n'est disponible actuellement.",
				"open": "Examiner et approuver",
				"title": "Examen du bon de livraison"
			},
			"stats": {
				"delivered": "Livrés",
				"onTheWay": "Affectés / en transit",
				"review": "En attente d'approbation"
			},
			"subtitle": "Examinez les bons de livraison de votre succursale, choisissez le chauffeur, puis approuvez-les."
		},
		dashboard: {
			"states": {
				"error": "Impossible de charger les données. Veuillez réessayer.",
				"retry": "Réessayer"
			},
			"columns": {
				"orderNumber": "Numéro de commande",
				"branch": "Succursale",
				"status": "Statut",
				"date": "Date",
				"purchaseOrder": "Commande liée",
				"blNumber": "Numéro BL"
			},
			"stats": {
				"totalOrders": "Total des commandes",
				"openOrders": "Commandes en cours",
				"deliveredOrders": "Commandes livrées",
				"openPurchases": "Demandes d'achat ouvertes",
				"newIncoming": "Nouvelles commandes reçues",
				"underReview": "En cours d'examen",
				"awaitingPurchase": "En attente d'achat",
				"preparing": "En préparation",
				"readyDetail": "Prêtes pour la livraison\xA0: {{count}}",
				"drafts": "Brouillons",
				"inProgressOrders": "En cours",
				"rejectedOrders": "Commandes refusées",
				"pendingRequests": "Nouvelles demandes d'achat",
				"inProgressRequests": "En cours",
				"purchasedRequests": "Acheté",
				"awaitingApproval": "En attente de votre approbation",
				"approvedNotes": "Approuvés",
				"onTheWay": "Affectés / en transit",
				"deliveredNotes": "Livrés"
			},
			"sections": {
				"ordersByStatus": "Commandes par statut (30 derniers jours)",
				"ordersPerDay": "Commandes des 7 derniers jours",
				"recentOrders": "Commandes récentes",
				"pendingIncoming": "Commandes reçues en attente d'examen",
				"myOrders": "Mes commandes",
				"openRequests": "Demandes d'achat ouvertes",
				"deliveries": "Bons de livraison"
			},
			"charts": { "ordersCount": "Nombre de commandes" }
		},
		notifications: {
			"header": {
				"center": "Centre de notifications",
				"title": "Notifications",
				"subtitle": "Suivez les dernières mises à jour et l'activité du système.",
				"markAllRead": "Tout marquer comme lu"
			},
			"summary": {
				"total": "Total des notifications",
				"unread": "Non lues"
			},
			"list": {
				"title": "Toutes les notifications",
				"count": "Notifications\xA0: {{count}}",
				"loading": "Chargement des notifications...",
				"newBadge": "• Nouveau"
			},
			"empty": {
				"title": "Aucune notification",
				"description": "Les nouvelles mises à jour et activités s'afficheront ici."
			}
		},
		events: {
			"newOrder": "Nouvelle commande",
			"newOrderBody": "Une nouvelle commande a été envoyée et attend d'être examinée",
			"newPurchase": "Nouvelle demande d'achat",
			"newPurchaseBody": "Une nouvelle demande d'achat a été créée et attend d'être traitée",
			"lowStock": "Alerte\xA0: stock faible",
			"lowStockBody": "Le stock d'un produit est passé sous le seuil minimum",
			"deliveryAssigned": "Ordre de livraison affecté",
			"deliveryAssignedBody": "Un chauffeur a été affecté à un nouvel ordre de livraison",
			"orderApproved": "Votre commande a été approuvée",
			"orderApprovedBody": "Le responsable d'entrepôt a approuvé votre commande, elle passe en préparation",
			"orderRejected": "Votre commande a été refusée",
			"orderRejectedBody": "Le responsable d'entrepôt a refusé votre commande. Consultez les remarques de la commande",
			"orderAssigned": "Votre commande est affectée à un chauffeur",
			"orderAssignedBody": "Un chauffeur a été affecté à la livraison de votre commande",
			"orderInDelivery": "Votre commande est en cours de livraison",
			"orderInDeliveryBody": "Votre commande est partie en livraison",
			"orderDelivered": "Commande livrée",
			"orderDeliveredBody": "La commande a été livrée avec succès",
			"orderCancelled": "Commande annulée",
			"orderCancelledBody": "Une commande en cours de traitement a été annulée",
			"purchaseCompleted": "Demande d'achat terminée",
			"purchaseCompletedBody": "Les produits manquants ont été achetés et le stock est à jour",
			"purchaseCancelled": "Demande d'achat annulée",
			"purchaseCancelledBody": "La demande d'achat a été annulée, consultez la commande",
			"newDeliveryNote": "Nouveau bon de livraison",
			"newDeliveryNoteBody": "Un nouveau bon de livraison attend votre examen et l'affectation d'un chauffeur",
			"deliveryFailed": "Livraison échouée",
			"deliveryFailedBody": "La livraison d'une commande a échoué"
		},
		orders: {
			"actions": {
				"cancel": "Annuler la commande",
				"delete": "Supprimer le brouillon",
				"edit": "Modifier",
				"send": "Envoyer la commande"
			},
			"confirm": {
				"cancelBody": "Voulez-vous vraiment annuler cette commande\xA0? Cette action est irréversible.",
				"cancelTitle": "Annuler la commande",
				"deleteBody": "Le brouillon et ses articles seront définitivement supprimés. Voulez-vous continuer\xA0?",
				"deleteTitle": "Supprimer le brouillon"
			},
			"details": {
				"historySubtitle": "Historique des modifications et des opérations effectuées sur la commande",
				"historyTitle": "Historique des changements de statut",
				"itemsSubtitle": "Produits et quantités demandés",
				"itemsTitle": "Articles de la commande",
				"notFound": "La commande est introuvable ou vous n'y avez pas accès",
				"overviewSubtitle": "Informations principales et statut de la commande",
				"overviewTitle": "Aperçu de la commande",
				"relatedSubtitle": "Détails des opérations liées à cette commande",
				"relatedTitle": "Informations associées",
				"subtitle": "Suivez le statut et les articles de la commande",
				"timelineSubtitle": "Étapes d'avancement de la commande"
			},
			"edit": {
				"description": "Modifiez les remarques et les articles demandés.",
				"footerNote": "Les modifications du brouillon ne seront enregistrées qu'après un clic sur le bouton Enregistrer.",
				"itemsHint": "Gérez les produits et les quantités demandés",
				"itemsTitle": "Articles de la commande",
				"notesHint": "Ajoutez des détails ou des instructions supplémentaires pour la commande",
				"notesPlaceholder": "Saisissez vos remarques ici...",
				"notesTitle": "Remarques de la commande",
				"title": "Modifier le brouillon"
			},
			"editor": {
				"addItem": "Ajouter un article",
				"empty": "Aucun article ajouté",
				"emptyHint": "Commencez par ajouter des produits à la commande",
				"itemNumber": "Article {{number}}",
				"productPlaceholder": "Sélectionner un produit",
				"removeItem": "Supprimer l'article",
				"subtitle": "Sélectionnez les produits et les quantités demandés",
				"title": "Articles de la commande"
			},
			"errorState": {
				"body": "Une erreur s'est produite lors de la connexion au serveur.",
				"retry": "Réessayer",
				"title": "Impossible de charger les données. Veuillez réessayer."
			},
			"errors": {
				"deleteBlocked": "Impossible de supprimer la commande\xA0: vous n'en avez pas l'autorisation ou elle n'est plus un brouillon.",
				"noItems": "Une commande sans article ne peut pas être envoyée.",
				"notDraft": "La commande n'est plus un brouillon\xA0; elle ne peut donc pas être modifiée.",
				"updateBlocked": "Impossible de mettre à jour la commande\xA0: son statut a changé ou vous n'en avez pas l'autorisation."
			},
			"fields": {
				"availableQty": "Quantité disponible",
				"branch": "Succursale",
				"createdAt": "Date de création",
				"creator": "Créé par",
				"notes": "Remarques",
				"orderNumber": "Numéro de commande",
				"product": "Produit",
				"quantity": "Quantité",
				"requestedQty": "Quantité demandée",
				"sku": "SKU",
				"status": "Statut",
				"unit": "Unité"
			},
			"history": {
				"by": "Par",
				"date": "Date",
				"empty": "Aucun changement de statut enregistré",
				"footer": "Journal d'activité de la commande",
				"from": "Statut précédent",
				"subtitle": "Suivez tous les changements apportés à la commande",
				"title": "Historique des changements de statut",
				"to": "Nouveau statut"
			},
			"items": {
				"empty": "Cette commande ne contient aucun article",
				"footer": "Détails des articles de la commande",
				"subtitle": "Détails des produits et des quantités",
				"title": "Articles de la commande"
			},
			"related": {
				"deliveries": "Bons de livraison",
				"deliverySubtitle": "Historique des livraisons liées à cette commande",
				"loadFailed": "Impossible de charger les données. Veuillez réessayer.",
				"none": "Aucun enregistrement lié.",
				"purchaseRequest": "Demande d'achat",
				"purchaseSubtitle": "Demandes d'achat générées à partir de cette commande",
				"purchases": "Demandes d'achat liées"
			},
			"timeline": {
				"awaitingPurchase": "La commande attend l'achat des articles manquants.",
				"cancelled": "Cette commande a été annulée.",
				"footer": "Suivez les étapes de la commande",
				"rejected": "Cette commande a été refusée et n'ira pas plus loin.",
				"statusNotice": "Mise à jour du statut de la commande",
				"subtitle": "Étapes de traitement de la commande et statut actuel",
				"title": "Avancement de la commande"
			},
			"toast": {
				"actionFailed": "Impossible d'effectuer l'action",
				"cancelled": "Commande annulée",
				"deleted": "Brouillon supprimé",
				"sent": "Commande envoyée",
				"updateFailed": "Impossible d'enregistrer les modifications",
				"updated": "Modifications de la commande enregistrées"
			},
			"validation": {
				"badQty": "La quantité doit être supérieure à zéro.",
				"duplicate": "Un même produit ne peut pas apparaître deux fois dans une commande.",
				"noItems": "Ajoutez au moins un article.",
				"noProduct": "Sélectionnez un produit sur chaque ligne."
			}
		},
		office: {
			"newOrder": {
				"errors": { "noBranch": "Sélectionnez une succursale." },
				"toast": {
					"savedNotSent": "La commande a été enregistrée comme brouillon, mais n'a pas pu être envoyée. Envoyez-la depuis la page de détails.",
					"sent": "Commande envoyée",
					"savedDraft": "Commande enregistrée comme brouillon",
					"createFailed": "Impossible de créer la commande. Aucune donnée n'a été enregistrée."
				},
				"subtitle": "Sélectionnez la succursale et les produits demandés",
				"details": "Informations de la commande",
				"fields": {
					"branch": "Succursale",
					"notes": "Remarques"
				},
				"placeholders": { "branch": "Sélectionner une succursale" },
				"items": "Produits de la commande",
				"actions": {
					"saveDraft": "Enregistrer comme brouillon",
					"send": "Envoyer la commande"
				}
			},
			"orders": {
				"columns": {
					"orderNumber": "Numéro de commande",
					"branch": "Succursale",
					"status": "Statut",
					"itemsCount": "Nombre de produits",
					"createdAt": "Date de création"
				},
				"actions": {
					"view": "Afficher",
					"newOrder": "Nouvelle commande"
				},
				"subtitle": "Créez des commandes et suivez leur statut",
				"stats": {
					"total": "Total des commandes",
					"drafts": "Brouillons",
					"inProgress": "En cours",
					"delivered": "Livrées"
				},
				"empty": {
					"title": "Aucune commande pour le moment",
					"description": "Commencez par créer une commande et l'envoyer à l'entrepôt."
				}
			}
		},
		purchasing: {
			"subtitle": "Suivez les demandes d'achat et saisissez les quantités achetées et leurs prix.",
			"listTitle": "Liste des demandes d'achat",
			"requestsCount": "Demandes d'achat\xA0: {{count}}",
			"empty": "Aucune demande d'achat",
			"emptyBody": "Les demandes d'achat créées par le responsable d'entrepôt s'afficheront ici.",
			"open": "Ouvrir la demande",
			"back": "Retour aux demandes d'achat",
			"notFound": "Demande d'achat introuvable",
			"notFoundBody": "La demande a peut-être été supprimée, ou vous n'avez pas l'autorisation de la consulter.",
			"cancel": "Annuler la demande",
			"cancelled": "Demande d'achat annulée",
			"detailsSubtitle": "Saisissez la quantité achetée et le prix unitaire de chaque article, puis terminez l'achat pour mettre à jour le stock.",
			"detailsTitle": "Détails de la demande d'achat",
			"detailsHint": "Informations de la demande, son statut et la commande liée",
			"itemsTitle": "Articles de la demande d'achat",
			"itemsHint": "Saisissez les quantités achetées et les prix unitaires",
			"noItems": "Cette demande ne contient aucun article",
			"saved": "Progression enregistrée",
			"saveProgress": "Enregistrer la progression",
			"complete": "Terminer l'achat",
			"completed": "Achat terminé et stock mis à jour",
			"readOnly": "Cette demande est clôturée et ne peut plus être modifiée.",
			"actionsHint": "Enregistrez la progression pour conserver les quantités et les prix saisis, ou terminez l'achat pour mettre à jour le stock.",
			"columns": {
				"order": "Commande",
				"branch": "Succursale",
				"items": "Nombre d'articles",
				"status": "Statut",
				"date": "Date de création"
			},
			"stats": {
				"pending": "En attente de démarrage",
				"inProgress": "En cours",
				"purchased": "Acheté"
			},
			"info": {
				"status": "Statut de la demande d'achat",
				"order": "Commande",
				"orderStatus": "Statut de la commande",
				"branch": "Succursale",
				"created": "Date de création",
				"notes": "Remarques"
			},
			"cancelConfirm": {
				"title": "Annuler la demande d'achat",
				"body": "La demande d'achat sera annulée et ne pourra plus être modifiée. Voulez-vous continuer\xA0?"
			},
			"confirm": {
				"title": "Confirmer la fin de l'achat",
				"body": "Les quantités suivantes seront ajoutées au stock de l'entrepôt central et la demande ne pourra plus être modifiée.",
				"listTitle": "Articles qui seront enregistrés",
				"short": "Attention\xA0: {{count}} des articles ont une quantité inférieure à la quantité demandée.",
				"action": "Confirmer et terminer"
			},
			"errors": {
				"statusChanged": "La demande d'achat n'est plus ouverte à la modification. Actualisez la page.",
				"denied": "Vous n'avez pas l'autorisation de modifier cette demande.",
				"generic": "Une erreur inattendue s'est produite. Veuillez réessayer.",
				"invalidNumber": "Saisissez un nombre valide (0 ou plus)",
				"priceRequired": "Saisissez le prix unitaire",
				"fixFields": "Corrigez les champs signalés, puis réessayez.",
				"noQuantity": "Saisissez une quantité achetée pour au moins un article."
			},
			"items": {
				"count": "Nombre d'articles",
				"heading": "Articles de la demande",
				"product": "Article",
				"required": "Quantité demandée",
				"stock": "Stock actuel",
				"purchased": "Quantité achetée",
				"unitPrice": "Prix unitaire",
				"total": "Total",
				"grandTotal": "Coût total de l'achat",
				"short": "Inférieure à la quantité demandée",
				"editHint": "Saisissez les quantités et les prix réels de chaque article",
				"viewHint": "Détails des articles et quantités enregistrées",
				"editable": "Modifiable"
			}
		},
		warehouse: {
			"delivery": {
				"blNumber": "Numéro BL",
				"branch": "Succursale",
				"branchManager": "Responsable de succursale",
				"create": "Créer un BL",
				"createHint": "Assurez-vous que les articles suivants sont préparés. Le bon de livraison sera envoyé au responsable de succursale pour examen.",
				"createTitle": "Créer un bon de livraison pour la commande {{number}}",
				"created": "Bon de livraison créé",
				"createdAt": "Date de création",
				"createdBy": "Créé par",
				"details": "Détails",
				"driver": "Chauffeur",
				"empty": "Aucun bon de livraison pour le moment",
				"emptyBody": "Les bons de livraison s'afficheront ici une fois les commandes préparées.",
				"forOrder": "Commande {{number}} · {{branch}}",
				"itemsCount": "Articles\xA0: {{count}}",
				"noteMissing": "La commande est prête, mais son bon de livraison n'a pas encore été créé. Veuillez réessayer.",
				"order": "Commande",
				"preparing": "Préparation de la commande démarrée",
				"print": {
					"button": "Imprimer le BL",
					"driver": "Chauffeur",
					"receiver": "Destinataire",
					"title": "Bon de livraison",
					"warehouse": "Magasinier"
				},
				"qty": "Quantité",
				"startPreparing": "Démarrer la préparation",
				"status": "Statut",
				"subtitle": "Préparez les commandes approuvées, créez les bons de livraison et suivez leur statut",
				"toPrepare": "Commandes en préparation",
				"tracking": "Suivi du statut",
				"waitingPurchase": "En attente de la fin de la demande d'achat"
			},
			"errors": {
				"check": "Valeur invalide\xA0: la quantité ne peut pas être négative ni inférieure à la quantité réservée.",
				"duplicate": "Cette valeur est déjà utilisée (le code produit doit être unique).",
				"duplicateBl": "Un bon de livraison existe déjà pour cette commande.",
				"forbidden": "Vous n'avez pas l'autorisation d'effectuer cette action.",
				"generic": "Une erreur inattendue s'est produite. Veuillez réessayer.",
				"insufficientStock": "Le stock est insuffisant pour préparer cette commande\xA0; elle conserve donc son statut actuel.",
				"listSeparator": ", ",
				"noShortage": "Tous les articles sont disponibles\xA0; aucune demande d'achat n'est nécessaire.",
				"purchasePending": "La demande d'achat n'est pas encore terminée.",
				"reasonRequired": "Le motif du refus est obligatoire.",
				"shortage": "Le stock est insuffisant pour tous les articles demandés. Créez une demande d'achat pour couvrir le manque.",
				"shortageItem": "{{name}} (demandé\xA0: {{requested}}, disponible\xA0: {{available}})",
				"stale": "Le statut de la commande a changé. Actualisez la page et réessayez.",
				"stockSaveFailed": "Le produit a été enregistré, mais la quantité n'a pas pu l'être. Ouvrez le produit et enregistrez de nouveau la quantité."
			},
			"inventory": {
				"active": "Produit actif",
				"addProduct": "Ajouter un produit",
				"available": "Disponible",
				"belowReserved": "La quantité ne peut pas être inférieure à la quantité réservée ({{reserved}}).",
				"defaultUnit": "Pièce",
				"editProduct": "Modifier le produit",
				"empty": "Aucun produit pour le moment",
				"emptyBody": "Ajoutez votre premier produit pour commencer à suivre le stock.",
				"formHint": "Informations du produit et sa quantité dans l'entrepôt central.",
				"inactive": "Inactif",
				"invalidNumbers": "Les quantités doivent être des nombres non négatifs.",
				"list": "Liste des produits",
				"low": "Stock faible",
				"lowCount": "Produits sous le seuil minimum de stock",
				"minLevel": "Seuil minimum de stock",
				"name": "Nom du produit",
				"ok": "Suffisant",
				"outCount": "Produits en rupture de stock",
				"quantity": "Quantité en stock",
				"quantityShort": "Quantité",
				"requiredFields": "Le nom, le code et l'unité sont obligatoires.",
				"reserved": "Réservé",
				"reservedHint": "Actuellement réservé\xA0: {{reserved}}",
				"saved": "Produit et stock enregistrés",
				"sku": "Code (SKU)",
				"state": "Statut",
				"subtitle": "Produits et quantités disponibles dans l'entrepôt central",
				"totalProducts": "Nombre de produits",
				"unit": "Unité"
			},
			"orders": {
				"approve": "Approuver la commande",
				"approved": "Commande approuvée",
				"availability": "Disponibilité",
				"available": "Disponible",
				"createPurchase": "Créer une demande d'achat",
				"createdBy": "Créé par\xA0: {{name}}",
				"empty": "Aucune commande reçue",
				"emptyBody": "Les commandes envoyées par les employés de bureau s'afficheront ici.",
				"enough": "Disponible",
				"missing": "Manque {{qty}}",
				"newCount": "Nouvelles commandes",
				"product": "Produit",
				"purchaseCreated": "Demande d'achat créée",
				"purchaseHint": "Une demande d'achat sera créée pour les quantités manquantes et le statut de la commande passera à «\xA0En attente d'achat\xA0».",
				"purchaseNotes": "Remarques pour le responsable des achats (facultatif)",
				"purchaseTitle": "Demande d'achat pour la commande {{number}}",
				"reason": "Motif du refus",
				"reject": "Refuser la commande",
				"rejectHint": "Saisissez le motif du refus\xA0; il s'affichera dans les remarques de la commande.",
				"rejectTitle": "Refuser la commande {{number}}",
				"rejected": "Commande refusée",
				"rejectionNote": "Motif du refus\xA0: {{reason}}",
				"requested": "Demandé",
				"reviewCount": "En cours d'examen",
				"reviewStarted": "Examen de la commande démarré",
				"startReview": "Commencer l'examen",
				"subtitle": "Examinez les commandes envoyées et vérifiez la disponibilité des articles en stock"
			}
		}
	}
})).map(([path, data]) => [path.split("/").pop().replace(".json", ""), { translation: data }]));
var rtlLanguages = [
	"ar",
	"he",
	"fa",
	"ur"
];
var stored = typeof window !== "undefined" ? window.localStorage.getItem("lang") : null;
var initial = stored && stored in resources ? stored : "ar";
function applyDirection(lng) {
	if (typeof document === "undefined") return;
	document.documentElement.lang = lng;
	document.documentElement.dir = rtlLanguages.includes(lng) ? "rtl" : "ltr";
}
instance.use(initReactI18next).init({
	resources,
	lng: initial,
	fallbackLng: "ar",
	interpolation: { escapeValue: false }
});
instance.on("languageChanged", (lng) => {
	applyDirection(lng);
	try {
		window.localStorage.setItem("lang", lng);
	} catch {}
});
applyDirection(initial);
var i18n_default = instance;
//#endregion
export { i18n_default as t };
