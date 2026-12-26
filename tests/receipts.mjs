// Test receipts. "\t" separates the left and right column. Items: [name, quantity, line total, discount on the line].
// Layouts follow what restaurants in each country print: tax included or added, service, tips, rounding, tax IDs in the header.
const R = (id, cur, text, want) => ({ id, cur, lines: text.trim().split('\n').map(l => l.trim()), want: { disc: 0, svc: 0, tax: 0, other: 0, ...want } });
export const receipts = [
// ---------- USD: sales tax added, tip on top, no tax on the tip
R('usd-diner', 'USD', `
THE CORNER DINER
482 Valencia Street
San Francisco, CA 94110
(415) 555-0132
Server: Emily\tTable 12
Check #4821\tGuests: 4
12/19/2026 7:42 PM
2 Cheeseburger\t31.00
1 Caesar Salad\t13.50
1 Buttermilk Pancakes\t14.25
3 Iced Tea\t11.25
1 Hot Water Lemon\t2.00
Subtotal\t72.00
Sales Tax\t6.21
Total\t$78.21
Suggested Tip:
18% (Tip $12.96 Total $91.17)
20% (Tip $14.40 Total $92.61)
22% (Tip $15.84 Total $94.05)
Thank you!`, { items: [['Cheeseburger', 2, 31], ['Caesar Salad', 1, 13.5], ['Buttermilk Pancakes', 1, 14.25], ['Iced Tea', 3, 11.25], ['Hot Water Lemon', 1, 2]], tax: 6.21, total: 78.21 }),
R('usd-gratuity', 'USD', `
HARBOR STEAKHOUSE
New York, NY 10013
Order 10234
Date 12/20/2026
Ribeye Steak\t$1,048.00
Quarter Pound Burger\t$18.50
Tuna Tartare\t$24.00
Orange Juice\t$7.00
Discount\t-$20.00
Subtotal\t$1,077.50
Gratuity 18%\t$193.95
Tax\t$95.63
Total\t$1,367.08
Visa ****4242\t$1,367.08`, { items: [['Ribeye Steak', 1, 1048], ['Quarter Pound Burger', 1, 18.5], ['Tuna Tartare', 1, 24], ['Orange Juice', 1, 7]], disc: 20, svc: 193.95, tax: 95.63, total: 1367.08 }),
R('usd-twotax', 'USD', `
LOU'S PIZZA
Chicago, IL 60611
1 Deep Dish Large\t$28.95
2 Root Beer\t$7.50
1 Garlic Bread\t$6.45
SUBTOTAL\t$42.90
STATE TAX 6.25%\t$2.68
CITY TAX 4.50%\t$1.93
TOTAL\t$47.51
TIP\t$8.58
TOTAL\t$56.09`, { items: [['Deep Dish Large', 1, 28.95], ['Root Beer', 2, 7.5], ['Garlic Bread', 1, 6.45]], svc: 8.58, tax: 4.61, total: 56.09 }),
// ---------- EUR: comma decimals, tax always included, several languages
R('eur-german', 'EUR', `
Gasthaus Zur Linde
Hauptstrasse 24, 10115 Berlin
Steuernr. 27/123/45678
Rechnung Nr. 20417
Datum 19.12.2026 20:14
Tisch 7
2 x Wiener Schnitzel\t37,80 A
1 x Käsespätzle\t14,50 A
3 x Weizenbier 0,5l\t16,50 B
1 x Apfelstrudel\t7,90 A
Summe EUR\t76,70
Bar\t80,00
Rückgeld\t3,30
Netto\tMwSt\tBrutto
A 7%\t56,26\t3,94\t60,20
B 19%\t13,87\t2,63\t16,50
Vielen Dank für Ihren Besuch`, { items: [['Wiener Schnitzel', 2, 37.8], ['Käsespätzle', 1, 14.5], ['Weizenbier 0,5l', 3, 16.5], ['Apfelstrudel', 1, 7.9]], total: 76.7 }),
R('eur-italian', 'EUR', `
Trattoria da Enzo
Via dei Vascellari 29, 00153 Roma
P.IVA 01234567890
Coperto\t4\t€ 10,00
Cacio e pepe\t2\t€ 26,00
Saltimbocca\t1\t€ 18,50
Tiramisù\t2\t€ 14,00
Acqua naturale\t1\t€ 3,00
Subtotale\t€ 71,50
Sconto\t-€ 5,00
TOTALE COMPLESSIVO\t€ 66,50
di cui IVA\t€ 6,05
Pagamento contante\t€ 70,00
Resto\t€ 3,50`, { items: [['Coperto', 4, 10], ['Cacio e pepe', 2, 26], ['Saltimbocca', 1, 18.5], ['Tiramisù', 2, 14], ['Acqua naturale', 1, 3]], disc: 5, total: 66.5 }),
R('eur-french', 'EUR', `
Le Petit Bistrot
12 rue Oberkampf 75011 Paris
SIRET 123 456 789 00012
Table 5  Couverts 3
2 Menu du midi\t39,80 €
1 Magret de canard\t1.024,50 €
1 Verre de Bordeaux\t6,50 €
Sous-total\t1.070,80 €
Total TTC\t1.070,80 €
Dont TVA 10%\t96,75 €
Dont TVA 20%\t1,08 €
CB\t1.070,80 €`, { items: [['Menu du midi', 2, 39.8], ['Magret de canard', 1, 1024.5], ['Verre de Bordeaux', 1, 6.5]], total: 1070.8 }),
R('eur-spanish', 'EUR', `
Bar La Plata
Madrid 28004
Factura simplificada 1093
CANT DESCRIPCION PRECIO IMPORTE
3 Croquetas\t2,50\t7,50
1 Tortilla\t9,00\t9,00
4 Caña\t2,20\t8,80
TOTAL\t25,30 €
Base imponible\t23,00
IVA 10%\t2,30
Efectivo\t30,00
Cambio\t4,70`, { items: [['Croquetas', 3, 7.5], ['Tortilla', 1, 9], ['Caña', 4, 8.8]], total: 25.3 }),
// ---------- GBP: VAT included, optional 12.5% service
R('gbp-service', 'GBP', `
THE CROWN TAVERN
43 Clerkenwell Green
London EC1R 0EG
VAT No. 243 1817 12
Table 14   Covers 3
19/12/2026 20:31
2 Fish & Chips\t£35.90
1 Steak and Ale Pie\t£17.50
1 Hot Pot\t£16.25
3 Pint London Pride\t£19.80
1 Pot of Tea\t£3.50
Sub Total\t£92.95
Discretionary Service 12.5%\t£11.62
Total\t£104.57
VAT included @20%\t£15.49
Thank you for your visit`, { items: [['Fish & Chips', 2, 35.9], ['Steak and Ale Pie', 1, 17.5], ['Hot Pot', 1, 16.25], ['Pint London Pride', 3, 19.8], ['Pot of Tea', 1, 3.5]], svc: 11.62, total: 104.57 }),
R('gbp-cafe', 'GBP', `
Borough Kitchen Ltd
VAT Reg 321456789
Receipt 004512
Flat White x2\t7.20
Bacon Roll\t5.95
Ground Beef Pasty\t4.80
Total (inc VAT)\t£17.95
VISA CONTACTLESS\t£17.95
Net\t14.96
VAT 20%\t2.99`, { items: [['Flat White', 2, 7.2], ['Bacon Roll', 1, 5.95], ['Ground Beef Pasty', 1, 4.8]], total: 17.95 }),
R('gbp-promo', 'GBP', `
DISHOOM SHOREDITCH
7 Boundary Street London E2 7JE
Black Daal\t£9.90
Chicken Ruby\t£17.20
2 Garlic Naan\t£9.80
Mango Lassi\t£6.50
Promo Student 10%\t-£4.34
Subtotal\t£39.06
Service Charge\t£4.88
TOTAL DUE\t£43.94`, { items: [['Black Daal', 1, 9.9], ['Chicken Ruby', 1, 17.2], ['Garlic Naan', 2, 9.8], ['Mango Lassi', 1, 6.5]], disc: 4.34, svc: 4.88, total: 43.94 }),
// ---------- SGD: 10% service, then 9% GST on both
R('sgd-plusplus', 'SGD', `
KOPI TIAM HOUSE PTE LTD
11 Tanjong Pagar Road Singapore 088437
GST Reg No: 201012345K
Tax Invoice: 10234
Table: 8   Pax: 4
19/12/2026 19:42
2 Hainanese Chicken Rice\t17.80
1 Laksa\t9.90
1 Chilli Crab\t88.00
4 Teh Tarik\t11.20
1 Kaya Toast Set\t6.80
Subtotal\t133.70
Service Charge 10%\t13.37
GST 9%\t13.24
Total\t$160.31
PayNow\t$160.31`, { items: [['Hainanese Chicken Rice', 2, 17.8], ['Laksa', 1, 9.9], ['Chilli Crab', 1, 88], ['Teh Tarik', 4, 11.2], ['Kaya Toast Set', 1, 6.8]], svc: 13.37, tax: 13.24, total: 160.31 }),
R('sgd-inclusive', 'SGD', `
MAXWELL NOODLE BAR
UEN 53312345A
Singapore 069184
Bak Chor Mee S$6.50 x 2\tS$13.00
Prawn Noodle\tS$8.50
Lime Juice\tS$2.50
Total (Incl. GST)\tS$24.00
GST 9% included\tS$1.98
NETS\tS$24.00`, { items: [['Bak Chor Mee', 2, 13], ['Prawn Noodle', 1, 8.5], ['Lime Juice', 1, 2.5]], total: 24 }),
R('sgd-discount', 'SGD', `
DIN SUM PALACE
GST REG NO M2-0012345-6
Har Gow\t3\t@7.80\t23.40
Siew Mai\t2\t@7.20\t14.40
Char Siew Bao\t1\t@6.60\t6.60
Chinese Tea\t4\t@2.00\t8.00
SUB-TOTAL\t52.40
Member Disc 10%\t(5.24)
SVC CHG 10%\t4.72
GST 9%\t4.67
ROUNDING\t0.00
NETT TOTAL\tSGD 56.55`, { items: [['Har Gow', 3, 23.4], ['Siew Mai', 2, 14.4], ['Char Siew Bao', 1, 6.6], ['Chinese Tea', 4, 8]], disc: 5.24, svc: 4.72, tax: 4.67, total: 56.55 }),
// ---------- MYR: 10% service, 6% SST, rounding to 5 sen
R('myr-sst', 'MYR', `
RESTORAN NASI KANDAR PELITA SDN BHD
149 Jalan Ampang 50450 Kuala Lumpur
SST ID: W10-1808-32001234
Invoice No: 100238
Tarikh: 19/12/2026 13:20
Nasi Kandar Ayam\t2\t25.80
Roti Canai\t3\t5.40
Teh Tarik\t4\t10.00
Mee Goreng Mamak\t1\t8.90
Subtotal\t50.10
Service Charge (10%)\t5.01
SST (6%)\t3.31
Rounding Adj\t-0.02
Grand Total\tRM 58.40
Cash\tRM 60.00
Change\tRM 1.60`, { items: [['Nasi Kandar Ayam', 2, 25.8], ['Roti Canai', 3, 5.4], ['Teh Tarik', 4, 10], ['Mee Goreng Mamak', 1, 8.9]], svc: 5.01, tax: 3.31, other: -0.02, total: 58.4 }),
R('myr-malay', 'MYR', `
KEDAI KOPI AH SENG
Lot 12 Jalan Petaling 50000 KL
No. Resit 5521
1 Char Kuey Teow\tRM12.00
2 Kopi O\tRM5.60
1 Asam Laksa\tRM10.50
Jumlah Kecil\tRM28.10
Caj Perkhidmatan 5%\tRM1.41
Cukai Perkhidmatan 6%\tRM1.77
Pelarasan\tRM0.02
Jumlah Besar\tRM31.30
Tunai\tRM50.00
Baki\tRM18.70`, { items: [['Char Kuey Teow', 1, 12], ['Kopi O', 2, 5.6], ['Asam Laksa', 1, 10.5]], svc: 1.41, tax: 1.77, other: 0.02, total: 31.3 }),
R('myr-seafood', 'MYR', `
JETTY SEAFOOD RESTAURANT
Date 19-12-2026
Lobster Thermidor\t1\t1,280.00
Butter Prawn\t1\t68.00
Kangkung Belacan\t2\t36.00
Plain Rice\t6\t12.00
Sub Total\t1,396.00
Discount\t-46.00
Service Charge 10%\t135.00
Service Tax 6%\t89.10
Total\tMYR 1,574.10`, { items: [['Lobster Thermidor', 1, 1280], ['Butter Prawn', 1, 68], ['Kangkung Belacan', 2, 36], ['Plain Rice', 6, 12]], disc: 46, svc: 135, tax: 89.1, total: 1574.1 }),
// ---------- THB: 10% service, 7% VAT on both; also plain whole baht and Thai text
R('thb-plusplus', 'THB', `
BAAN SIAM RESTAURANT
88 Sukhumvit 55 Bangkok 10110
TAX ID 0105551234567
Tax Invoice (ABB) 004512
Date 19/12/2026 19:05
Table 9   Guest 4
1 Tom Yum Goong\t280.00
2 Pad Thai\t360.00
1 Whole Sea Bass\t1,250.00
4 Steamed Rice\t120.00
4 Singha Beer\t480.00
Subtotal\t2,490.00
Service Charge 10%\t249.00
VAT 7%\t191.73
Grand Total\t2,930.73`, { items: [['Tom Yum Goong', 1, 280], ['Pad Thai', 2, 360], ['Whole Sea Bass', 1, 1250], ['Steamed Rice', 4, 120], ['Singha Beer', 4, 480]], svc: 249, tax: 191.73, total: 2930.73 }),
R('thb-whole', 'THB', `
CHIANG MAI KITCHEN
Nimman Road, Thailand
Khao Soi Gai\t2\t160
Som Tam\t1\t80
Grilled Chicken\t1\t220
Water\t3\t45
Mango Sticky Rice\t1\t150
Total\t฿655
Cash\t฿1,000
Change\t฿345`, { items: [['Khao Soi Gai', 2, 160], ['Som Tam', 1, 80], ['Grilled Chicken', 1, 220], ['Water', 3, 45], ['Mango Sticky Rice', 1, 150]], total: 655 }),
R('thb-thai', 'THB', `
ร้านอาหารบ้านสวน
เชียงใหม่ โทร 053-123456
ใบเสร็จรับเงิน
วันที่ 19/12/2569 18:20
ต้มยำกุ้ง\t1\t180.00
ผัดไทย\t2\t140.00
ส้มตำ\t1\t60.00
ข้าวสวย\t3\t45.00
รวม\t425.00
ค่าบริการ 10%\t42.50
ภาษีมูลค่าเพิ่ม 7%\t32.73
รวมทั้งสิ้น\t500.23
เงินสด\t1,000.00
เงินทอน\t499.77`, { items: [['ต้มยำกุ้ง', 1, 180], ['ผัดไทย', 2, 140], ['ส้มตำ', 1, 60], ['ข้าวสวย', 3, 45]], svc: 42.5, tax: 32.73, total: 500.23 }),
// ---------- JPY: no decimals, tax added or included, often no Latin text at all
R('jpy-english', 'JPY', `
SHINJUKU RAMEN HOUSE
Tokyo, Japan
2026/12/19 20:15
Tonkotsu Ramen\t2\t¥1,960
Gyoza\t1\t¥480
Draft Beer\t3\t¥1,740
Edamame\t1\t¥350
Subtotal\t¥4,530
Consumption Tax 10%\t¥453
Total\t¥4,983
Cash\t¥5,000
Change\t¥17`, { items: [['Tonkotsu Ramen', 2, 1960], ['Gyoza', 1, 480], ['Draft Beer', 3, 1740], ['Edamame', 1, 350]], tax: 453, total: 4983 }),
R('jpy-izakaya', 'JPY', `
居酒屋 さくら
東京都新宿区西新宿1-2-3
電話 03-1234-5678
2026年12月19日 20:45
刺身盛り合わせ\t1\t¥1,980
焼き鳥\t5\t¥900
生ビール\t3\t¥1,740
枝豆\t1\t¥380
お通し\t3\t¥1,050
小計\t¥6,050
サービス料 10%\t¥605
消費税 10%\t¥665
合計\t¥7,320
お預り\t¥10,000
お釣り\t¥2,680`, { items: [['刺身盛り合わせ', 1, 1980], ['焼き鳥', 5, 900], ['生ビール', 3, 1740], ['枝豆', 1, 380], ['お通し', 3, 1050]], svc: 605, tax: 665, total: 7320 }),
R('jpy-inclusive', 'JPY', `
ファミリーレストラン青空
登録番号 T1234567890123
2026/12/19 12:31
ハンバーグ定食\t1,280円
カレーライス\t2点\t1,760円
ドリンクバー\t3点\t990円
割引\t-200円
合計\t3,830円
(10%対象\t3,830円)
(内消費税等\t348円)
現金\t4,000円
お釣り\t170円`, { items: [['ハンバーグ定食', 1, 1280], ['カレーライス', 2, 1760], ['ドリンクバー', 3, 990]], disc: 200, total: 3830 }),
// ---------- AUD: GST included, weekend and card surcharges
R('aud-surcharge', 'AUD', `
BONDI SEAFOOD GRILL
Tax Invoice
ABN 51 824 753 556
12 Campbell Pde Bondi Beach NSW 2026
Sunday 20/12/2026 13:05
2 Barramundi\t78.00
1 Beef Tips\t29.50
1 Kids Pasta\t16.00
3 Flat White\t16.50
Subtotal\t$140.00
Sunday Surcharge 10%\t$14.00
Card Surcharge 1.5%\t$2.31
Total\t$156.31
GST Included in Total\t$14.21
EFTPOS\t$156.31`, { items: [['Barramundi', 2, 78], ['Beef Tips', 1, 29.5], ['Kids Pasta', 1, 16], ['Flat White', 3, 16.5]], other: 16.31, total: 156.31 }),
R('aud-cafe', 'AUD', `
LITTLE COLLINS CAFE
Melbourne VIC 3000
ABN: 12 345 678 901
Tax Invoice 20417
1 x Smashed Avo\t$24.00
2 x Long Black\t$10.00
1 x Banana Bread\t$8.50
1 x Sparkling Water\t$6.00
TOTAL\t$48.50
Total includes GST of\t$4.41
Mastercard\t$48.50`, { items: [['Smashed Avo', 1, 24], ['Long Black', 2, 10], ['Banana Bread', 1, 8.5], ['Sparkling Water', 1, 6]], total: 48.5 }),
R('aud-itemdisc', 'AUD', `
QUEEN VIC BISTRO
Brisbane QLD 4000
Parmigiana\t$26.00
Happy Hour Disc\t-$6.00
Schooner Pale Ale\t2\t$19.00
Garlic Prawns\t$22.50
Subtotal\t$61.50
Total\t$61.50
Includes GST\t$5.59`, { items: [['Parmigiana', 1, 20, 6], ['Schooner Pale Ale', 2, 19], ['Garlic Prawns', 1, 22.5]], total: 61.5 }),
];
// Indonesian receipts: the new reader has to give exactly what the old one gave.
export const idr = [
R('idr-warung', 'IDR', `
WARUNG SEDERHANA
Jl. Sudirman No. 12 Jakarta
Telp 021-5551234
19/12/2026 19:20
2 Nasi Goreng Spesial\t90.000
1 Sate Ayam\t58.000
3 Es Teh Manis\t24.000
Subtotal\t172.000
Service 5%\t8.600
PB1 10%\t18.060
Total\t198.660
Tunai\t200.000
Kembali\t1.340`, { items: [['Nasi Goreng Spesial', 2, 90000], ['Sate Ayam', 1, 58000], ['Es Teh Manis', 3, 24000]], svc: 8600, tax: 18060, total: 198660 }),
R('idr-hemat', 'IDR', `
SUPER INDO
NPWP 01.234.567.8-901.000
INDOMIE GORENG 5 x 3.100\t15.500
HEMAT\t-1.500
AYAM POTONG\t42.900
TEH BOTOL 2 x 5.000\t10.000
TOTAL\t66.900
TUNAI\t100.000
KEMBALI\t33.100
PPN SUDAH TERMASUK`, { items: [['INDOMIE GORENG', 5, 14000, 1500], ['AYAM POTONG', 1, 42900], ['TEH BOTOL', 2, 10000]], total: 66900 }),
R('idr-cafe', 'IDR', `
KOPI KENANGAN SENJA
Meja 7
Rp format
1 Kopi Susu\tRp 28.000
1 Hot Water\tRp 5.000
2 Croissant\tRp 64.000
Subtotal\tRp 97.000
Diskon\t-Rp 10.000
Pajak Resto 10%\tRp 8.700
Pembulatan\t-Rp 700
Total Bayar\tRp 95.000
QRIS\tRp 95.000`, { items: [['Kopi Susu', 1, 28000], ['Hot Water', 1, 5000], ['Croissant', 2, 64000]], disc: 10000, tax: 8700, other: -700, total: 95000 }),
R('idr-decimals', 'IDR', `
HOTEL BOROBUDUR
Guest Check 20417
1 Sop Buntut\t185.000,00
2 Jus Jeruk\t110.000,00
Sub Total\t295.000,00
Service Charge\t29.500,00
Government Tax\t32.450,00
Grand Total\t356.950,00`, { items: [['Sop Buntut', 1, 185000], ['Jus Jeruk', 2, 110000]], svc: 29500, tax: 32450, total: 356950 }),
R('idr-weight', 'IDR', `
SEAFOOD 99
Kepiting Saos Padang 650 @ 200.000\t130.000
3 Nasi Putih @ 8.000\t24.000
Cah Kangkung\t32.000
TOTAL\t186.000`, { items: [['Kepiting Saos Padang 650 g', 1, 130000], ['Nasi Putih', 3, 24000], ['Cah Kangkung', 1, 32000]], total: 186000 }),
];
// Menu words that must never be taken for a total, tax, discount or payment line.
export const menuWords = `water,sparkling water,hot water,ground beef,quarter pound burger,hot pot,pot of tea,pot noodle,seafood pot,tuna,tuna sandwich,orange juice,cashew chicken,beef tips,steak tips,raw bar,chocolate bar,granola bar,round steak,eye round,date pudding,medjool dates,cardamom bun,charred corn,cable car roll,primo pasta,prom punch,serrano ham,taro cake,tartare,taxi burger,natto,vanilla,ivan's stew,sundae,rounds of toast,sambal,summer rolls,sumo roll,barley soup,barbecue ribs,baklava,restaurant salad,tableside guacamole,older cheddar,cider,netted melon,chance beer,mango,banana,rum & cola,visayan chicken`.split(',');
