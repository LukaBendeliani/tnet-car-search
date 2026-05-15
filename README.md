# მანქანების ძებნა

myauto.ge-სთან თავსებადი ფრონტი მანქანების ძებნისთვის — ფილტრებით, სორტირებით, პაგინაციით და მობილური ლეიაუტით.

## ტექნოლოგიები

- **React 19** + **TypeScript**
- **Tailwind CSS 3** (არბიტრალური ფერების მნიშვნელობებით, ცალკე `ink`/`brand` ტოკენებით **არ** იყენებს)
- **Create React App** (`react-scripts 5`)
- მონაცემები: `api2.myauto.ge` და `static.my.ge`-ს საჯარო ენდპოინტები

## სტარტი

```bash
npm install
npm start
```

შემდეგ გახსენი [http://localhost:3000](http://localhost:3000).

## ბილდი

```bash
npm run build
```

CI მოდიც გადის სუფთად — TypeScript და ESLint წესები ბილდის დროს enforced-ია.

## API

ფრონტი პირდაპირ ლაპარაკობს myauto-ს API-სთან:

| ენდპოინტი | მიზანი |
| --- | --- |
| `GET https://static.my.ge/myauto/js/mans.json` | მწარმოებლების სია (კარი/სპეც/მოტო ფლაგებით) |
| `GET https://api2.myauto.ge/ka/getManModels?man_id={n}` | მოდელების სია მწარმოებლის მიხედვით |
| `GET https://api2.myauto.ge/ka/cats/get` | კატეგორიების სია |
| `GET https://api2.myauto.ge/ka/products/?...` | პროდუქტების სიის გვერდი (30 ერთეული, `meta.last_page`-ით) |
| `GET https://api2.myauto.ge/ka/products/count?...` | მხოლოდ შედეგების ჯამური რაოდენობა (`{ data: [{ count: N }] }`) |

ძებნის პარამეტრები (`src/api/client.ts` → `buildProductsParams`):

- `TypeID` — 0 (კარი) / 1 (სპეც) / 2 (მოტო)
- `ForRent` — 0 (იყიდება) / 1 (ქირავდება)
- `Mans` — `man_id` ან `man_id.model_id.model_id`, რამდენიმე ნაკრები `-`-ით გაერთიანდება
- `Cats` — `category_id.category_id`
- `PriceFrom`, `PriceTo`
- `CurrencyID` — 1 GEL, 2 USD
- `Period` — `1h | 3h | 6h | 12h | 24h | 1d | 2d | ...`
- `SortOrder` — 1..6
- `VipTypeId` — 10 / 15 / 20 (VIP / VIP+ / S-VIP)
- `Page` — გვერდი (1...n)

სურათის URL ფორმატი: `https://static.my.ge/myauto/photos/{photo}/thumbs/{car_id}_{n}.jpg?v={photo_ver}`.

## სტრუქტურა

```
src/
├── api/
│   ├── client.ts         # fetch wrapper-ი, URL ბილდერი, ენდპოინტების ფუნქციები
│   ├── types.ts          # API-ის ტიპები (ApiProduct, ApiProductsMeta...)
│   ├── adapt.ts          # ApiProduct → DisplayCar (ფასი, განბაჟება, სტიკერები)
│   └── lookups.ts        # ID → ქართული სახელის რუკები (fuel/gear/location/stickers)
├── components/
│   ├── filters/          # FilterSidebar, DealTypeToggle, PriceRange, MobileFilterDrawer
│   ├── icons/            # ყველა SVG ხატულა (Hot, Heart, Compare, Edit, ფლაგი...)
│   ├── layout/           # Header, Logo, Breadcrumb
│   ├── listings/         # CarCard, CarList, Pagination
│   └── ui/               # ხელახლა გამოყენებადი UI (Select)
├── hooks/
│   ├── useAsync.ts       # ზოგადი race-safe ლოადერი
│   ├── useManufacturers.ts
│   ├── useCategories.ts
│   ├── useProducts.ts
│   └── usePreviewCount.ts # ცოცხალი ღილაკის count, debounced
├── types/                # FilterState, VehicleType, Currency...
├── utils/                # formatNumber / formatPrice / onlyDigits
├── App.tsx
└── index.tsx
```

## ფიჩერები

### ფილტრის გვერდითი პანელი (`FilterSidebar`)

- ტრანსპორტის ტიპის ტაბები (მანქანა / ტექნიკა / მოტო) — ცვლის ხილულ მწარმოებლებსა და კატეგორიებს
- გარიგების ტიპი (იყიდება / ქირავდება)
- მწარმოებელი (ძებნადი)
- კატეგორია
- ფასი — `from` / `to`, ფონზე GEL/USD გადართვით; ციფრები ფორმატდება ათასების გამყოფით
- "ძებნა" ღილაკი ცოცხალ count-ს აჩვენებს pending ფილტრებზე (`/products/count`-ის გავლით, debounce 300 ms); ჩატვირთვისას spinner

### ლისტინგების ჰედერი (`CarList`)

- პერიოდისა და სორტირების Select-ები
- მობილზე: ფილტრის ღილაკი + ცოცხალი pill-ები გამოყენებული ფილტრებისთვის (X-ით აიხსნება)
- პაგინაცია (`meta.last_page`-დან); გვერდის შეცვლისას smooth scroll ზევით

### ბარათი (`CarCard`)

- ფასი (GEL ან USD, currency-ის მიხედვით) და განბაჟების სტატუსი (`#26B753` მწვანე ან `#FF3B30` წითელი ღირებულებით — გადათვლა engine_volume + age-დან)
- VIP-ის ბეიჯი — VIP `#4A6CFA`, VIP+ `#FEC900`, S-VIP `#FF8600`; tier-ი `order_number`-დან (10/15/20)
- სტიკერები — `stickers`-ის prime-ფაქტორიზაცია (3, 5, 7, 11, ... → ქართული label-ი), დივაიდერის ქვემოთ
- `prom_color === 1` ბარათს ანიჭებს `bg-[#F0F9F7] / border-[#59D8C9]` ფერებს
- ანალიტიკა: Hot icon + `X ნახვა • Y დღის წინ` (წამები/წუთები/საათები/დღეები)
- მობილ ლეიაუტი: VIP + სათაური ერთ ხაზზე, ფასი/განბაჟება მე-2 ხაზზე, შემდეგ სურათი (Heart icon ზედა მარჯვენაში), 6 სტატი (2 სვეტი, ხატულების გარეშე), დივაიდერი, ანალიტიკა + 2 ხატულა

### სხვა

- VIP listings ბუბლირდება გვერდის ზევით (stable client-side sort by `vipTier` desc)
- მობილური ფილტრის drawer-ი full-screen, მარცხნიდან გადმოდის
- `bg-canvas`, `border-line`, `success`, `danger` — დარჩენილი semantic ფერები; დანარჩენი ყველაფერი არბიტრალური hex-ით (`bg-[#FF6B00]`-ის სტილში)

## შენიშვნები

- CRA-ის CI რეჟიმი (`CI=true npm run build`) გადის სუფთად.
- API-ის გარკვეული ენდპოინტები Cloudflare-ის გასვლის შემოწმებას ექვემდებარება — `static.my.ge`-ის ფაილები ხელმისაწვდომია, ხოლო `api2.myauto.ge` მუშაობს იმ ბრაუზერებიდან, რომლებსაც `cf_clearance` cookie უკვე აქვთ. პროდაქშენ წყვეტა მოითხოვს უკანა მხარეს ან CORS პროქსის.
