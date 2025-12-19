1 ה data בתוך ה־dependencies    אבל בתוך ה־effect קיים setData(...)   מה שאומר בפועל  כל setData משנה את data מאחר וdata  הוא אוביקט יש לו כתובת חדשה כל פעם שהוא חוזר  ו React חושב שה־dependency  השתנה ולכן מריץ שוב את הusereffect  זה יכול להגיע ללולאה אינסופית  ולתקיעת הUI הרבה קריאות api  הרבה re renders מיותרים 



2 בעיה שניה אין טיפול במקרה של שגיאה למשל הקונפוננטה יורדת  אם יש שגיאת רשת ולא חוזרת תגובה ה־UI לא יודע להציג “טוען/נכשל” זה דופק ביצועים כי הui לא יודע איך להגיב למשל במקרה של שגיאת רשת  או כפי שציינתי אם הקונפוננטה נופלת בזמן שנישלחה כבר בקשה 

רצוי לבצע בדיקה אם הקונפוננטה קיימת או לא

להלן דוגמא שמטפלת באו מעבר לדף אחד  או בעיית תקשורת עם השרת  כלומר השרת לא עונה או בעיה שהשרת מחזיר שגיאה 





useEffect(() => {

&nbsp; const controller = new AbortController();



&nbsp; fetch("/api/data", { signal: controller.signal })

&nbsp;   .then(res => {

&nbsp;     if (!res.ok) throw new Error(`HTTP ${res.status}`);

&nbsp;     return res.json();

&nbsp;   })

&nbsp;   .then(setData)

&nbsp;   .catch(err => {

&nbsp;     if (err.name === "AbortError") return;

&nbsp;     console.error("Network/API error:", err);

&nbsp;   });



&nbsp; return () => controller.abort();

}, \[]);



1 אם עוברים דף  זה מופעל   return () => controller.abort();  מגיעים לפה   if (err.name === "AbortError") return;

2 שגיאת רשת אמיתית  fetch נכשל  מגיעים  לפה console.error("Network/API error:", err);

3 בשגיאה יזומה הגיע לפה if (!res.ok) throw new Error(`HTTP ${res.status}`);  ואז נעבור ל catch  





