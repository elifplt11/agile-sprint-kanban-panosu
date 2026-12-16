# Agile Sprint ve Kanban Görev Yönetim Panosu

Yazılım geliştirme ekiplerinin aktif sprint döngüsündeki görevlerini **Yapılacaklar (To Do)**, **Devam Edenler (In Progress)** ve **Tamamlananlar (Done)** aşamaları arasında sürükle-bırak (Drag & Drop API) yöntemiyle yönetebildiği, öncelik etiketleme ve kalıcı veri depolama (LocalStorage) özelliklerine sahip web tabanlı proje yönetim uygulamasıdır.

## Özellikler
- **Sürükle-Bırak (Drag & Drop) Desteği:** HTML5 Drag & Drop API ile görev kartlarını sütunlar arasında akıcı biçimde taşıma.
- **Görev ve Öncelik Yönetimi:** Görev başlığı, sorumlu kişi, hikâye puanı (Story Points) ve öncelik seviyesi (Düşük, Orta, Yüksek) tanımlama.
- **Kalıcı Depolama:** Tarayıcı tabanlı `localStorage` entegrasyonu ile sayfa yenilense dahi mevcut sprint verilerini koruma.
- **Anlık İstatistikler:** Sütun bazlı aktif görev sayacı ve sprint ilerleme durumu takibi.

## Kullanılan Teknolojiler
- **Dil:** JavaScript (ES6+ Modüler Yapı)
- **Arayüz:** HTML5, CSS3 (Flexbox & Grid)
- **Depolama:** Web Storage API (`localStorage`)
