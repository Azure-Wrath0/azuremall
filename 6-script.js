const departments = [
  { emoji: "🥦", name: "Vegetables", ar: "خضار" },
  { emoji: "🍎", name: "Fruit", ar: "فاكهة" },
  { emoji: "🥩", name: "Meat", ar: "لحوم ودواجن" },
  { emoji: "🐟", name: "Seafood", ar: "مأكولات بحرية" },
  { emoji: "🥛", name: "Dairy", ar: "ألبان وأجبان" },
  { emoji: "🍞", name: "Bakery", ar: "مخبوزات" },
  { emoji: "🍚", name: "Pantry", ar: "بقالة" },
  { emoji: "🧃", name: "Drinks", ar: "مشروبات" },
  { emoji: "🍬", name: "Candy & Snacks", ar: "حلويات وسناكس" },
  { emoji: "🇪🇬", name: "Egyptian Corner", ar: "ركن مصري" },
  { emoji: "🧊", name: "Frozen", ar: "مجمدات" },
  { emoji: "🧼", name: "Household & Cleaning", ar: "منظفات ومستلزمات" },
  { emoji: "💄", name: "Beauty & Care", ar: "عناية وجمال" },
  { emoji: "📱", name: "Electronics", ar: "إلكترونيات" },
  { emoji: "🍳", name: "Kitchen & Home", ar: "مطبخ ومنزل" },
  { emoji: "🧸", name: "Toys & Games", ar: "ألعاب" },
  { emoji: "✏️", name: "Stationery & School", ar: "أدوات مدرسية" },
  { emoji: "👶", name: "Baby & Kids", ar: "أطفال ورضّع" },
  { emoji: "🐾", name: "Pets", ar: "حيوانات أليفة" },
  { emoji: "⚽", name: "Sports & Outdoors", ar: "رياضة وخارجيات" },
  { emoji: "👕", name: "Clothing", ar: "ملابس" },
];

const products = [
  { emoji: "🥕", name: "Carrots 1kg", nameAr: "جزر ١ كجم", dept: "Vegetables", price: 24, origin: "Egypt, Fayoum", aisle: "A1",
    text: "Sweet, crunchy and best in winter. Good for your eyes, according to a study of one guy named Hany.",
    textAr: "حلو ومقرمش وأحلى حاجة في الشتاء. بيقوّي النظر، حسب دراسة عملناها على واحد اسمه هاني." },
  { emoji: "🍅", name: "Tomatoes 1kg", nameAr: "طماطم ١ كجم", dept: "Vegetables", price: 40, origin: "Egypt, Beheira", aisle: "A1",
    text: "Firm red tomatoes for salad and sauce. Do not put them in the fridge or an uncle will notice from another street.",
    textAr: "طماطم حمرا جامدة للسلطة والصلصة. متحطهاش في التلاجة وإلا عمّك هيشوف من الشارع اللي جنبنا." },
  { emoji: "🥒", name: "Cucumbers 1kg", nameAr: "خيار ١ كجم", dept: "Vegetables", price: 30, origin: "Egypt, Giza", aisle: "A1",
    text: "Thin-skinned and crisp, the kind you eat with ful at breakfast. The calmest item in the building.",
    textAr: "خيار رفيع ومقرمش، من النوع اللي بيتاكل مع الفول الصبح. أهدى حاجة في المول." },
  { emoji: "🧅", name: "Onions 1kg", nameAr: "بصل ١ كجم", dept: "Vegetables", price: 18, origin: "Egypt, Minya", aisle: "A2",
    text: "Red onions, strong and cheap. Cheaper than therapy, works the same way.",
    textAr: "بصل أحمر حاد ورخيص. أرخص من الدكتور النفسي وبيعمل نفس الشغل." },
  { emoji: "🥔", name: "Potatoes 2kg", nameAr: "بطاطس ٢ كجم", dept: "Vegetables", price: 48, origin: "Egypt, Menoufia", aisle: "A2",
    text: "All-purpose potatoes, good for fries, mash and arguments about fries. Not a couch.",
    textAr: "بطاطس لكل الاستخدامات، للبطاطس المحمرة والمهروسة وخناقات البطاطس. مش كنبة." },
  { emoji: "🥬", name: "Lettuce", nameAr: "خس", dept: "Vegetables", price: 22, origin: "Egypt, Qalyubia", aisle: "A1",
    text: "Crisp romaine heads, washed once. Knows everything about everyone in the salad.",
    textAr: "رؤوس خس رومي مقرمشة ومغسولة مرة. عارف كل أسرار السلطة." },
  { emoji: "🌶️", name: "Hot Peppers 250g", nameAr: "فلفل حار ٢٥٠ جم", dept: "Vegetables", price: 16, origin: "Egypt, Fayoum", aisle: "A3",
    text: "The label says mild. The label is a liar. Keep yogurt nearby.",
    textAr: "مكتوب عليه خفيف. الكلام ده كدب. خلي الزبادي جنبك." },
  { emoji: "🥦", name: "Broccoli", nameAr: "بروكلي", dept: "Vegetables", price: 32, origin: "Egypt, Beheira", aisle: "A3",
    text: "Fresh heads, good steamed or roasted. A tiny tree for people scared of real trees.",
    textAr: "رؤوس طازة تنفع سلق أو شوي. شجرة صغيرة للي بيخافوا من الشجر الحقيقي." },
  { emoji: "🍆", name: "Eggplant 1kg", nameAr: "باذنجان ١ كجم", dept: "Vegetables", price: 28, origin: "Egypt, Giza", aisle: "A2",
    text: "Black eggplants for fried slices and mahshi. Purple, yes. No, it is not the button.",
    textAr: "باذنجان أسود للمقلي والمحشي. أيوه لونه موف. لا، ده مش زرار الموف." },
  { emoji: "🌽", name: "Corn x3", nameAr: "ذرة ×٣", dept: "Vegetables", price: 30, origin: "Egypt, Sharqia", aisle: "A3",
    text: "Sweet corn on the cob. Best grilled on the roadside with salt and lemon. Has ears, refuses to listen.",
    textAr: "ذرة حلوة على الكوز. أحلى مشوية على الطريق بملح وليمون. ليها ودان ومش بتسمع." },
  { emoji: "🧄", name: "Garlic 250g", nameAr: "ثوم ٢٥٠ جم", dept: "Vegetables", price: 20, origin: "Egypt, Beni Suef", aisle: "A2",
    text: "Strong local garlic, the base of every good sauce. Keeps vampires and coworkers away.",
    textAr: "ثوم بلدي قوي أساس كل صلصة. بيبعد مصاصي الدماء وزمايلك." },
  { emoji: "🥗", name: "Mixed Salad Bag", nameAr: "كيس سلطة مشكلة", dept: "Vegetables", price: 26, origin: "Egypt, Qalyubia", aisle: "A1",
    text: "Pre-washed greens, arugula and parsley. Egyptian arugula is spicy and proud of it.",
    textAr: "ورقيات مغسولة وجرجير وبقدونس. الجرجير المصري حار وفخور بنفسه." },
  { emoji: "🌿", name: "Fresh Molokhia 500g", nameAr: "ملوخية طازجة ٥٠٠ جم", dept: "Vegetables", price: 20, origin: "Egypt, Menoufia", aisle: "A3",
    text: "Chopped fresh molokhia, ready for the pot with garlic and coriander. Slimy on purpose. Do not apologize for it.",
    textAr: "ملوخية مفرومة جاهزة للحلة بالتوم والكزبرة. لزجة بمزاجها، متتأسفش عنها." },
  { emoji: "🫛", name: "Okra (Bamya) 500g", nameAr: "بامية ٥٠٠ جم", dept: "Vegetables", price: 36, origin: "Egypt, Giza", aisle: "A3",
    text: "Small tender okra for stew with tomato sauce. Divides families, unites the pot.",
    textAr: "بامية صغيرة طرية للطاجن بصلصة الطماطم. بتفرّق العيلة وبتجمّع الحلة." },
  { emoji: "🍠", name: "Sweet Potatoes 1kg", nameAr: "بطاطا ١ كجم", dept: "Vegetables", price: 22, origin: "Egypt, Beheira", aisle: "A2",
    text: "Baked sweet potato is a winter street food. Wrap it in a bag and hold it like a hand warmer.",
    textAr: "البطاطا المشوية أكلة الشتاء في الشارع. لفّها في كيس وامسكها زي دفاية." },
  { emoji: "🍋", name: "Lemons 1kg", nameAr: "ليمون ١ كجم", dept: "Fruit", price: 36, origin: "Egypt, Ismailia", aisle: "B1",
    text: "Juicy lemons for juice, tea and salads. When life gives you these, you still pay us.",
    textAr: "ليمون عصير للعصير والشاي والسلطات. لما الدنيا تدّيك ليمون، لسه هتدفع لنا." },
  { emoji: "🍎", name: "Apples 1kg", nameAr: "تفاح ١ كجم", dept: "Fruit", price: 50, origin: "Lebanon", aisle: "B1",
    text: "Crisp red apples. One a day keeps the doctor away. Does not work on teachers.",
    textAr: "تفاح أحمر مقرمش. تفاحة كل يوم تبعد الدكتور. ماتبعدش المدرس." },
  { emoji: "🍌", name: "Bananas 1kg", nameAr: "موز ١ كجم", dept: "Fruit", price: 26, origin: "Egypt, Qalyubia", aisle: "B1",
    text: "Local bananas, small and very sweet. They come in their own wrapper, very eco.",
    textAr: "موز بلدي صغير وحلو جداً. جاي في غلافه الخاص، صديق للبيئة." },
  { emoji: "🍉", name: "Watermelon (whole)", nameAr: "بطيخ (حبة كاملة)", dept: "Fruit", price: 80, origin: "Egypt, Nubaria", aisle: "B2",
    text: "A big summer watermelon, heavy and cold. Knock on it. It will not answer, but you will pretend to know.",
    textAr: "بطيخة صيفي تقيلة وساقعة. خبط عليها. مش هترد، بس هتحس إنك فاهم." },
  { emoji: "🍓", name: "Strawberries 500g", nameAr: "فراولة ٥٠٠ جم", dept: "Fruit", price: 65, origin: "Egypt, Qalyubia", aisle: "B2",
    text: "Winter strawberries, red and soft. Gone in 4 minutes, nobody knows where.",
    textAr: "فراولة شتوي حمرا وطرية. بتخلص في ٤ دقايق ومحدش عارف راحت فين." },
  { emoji: "🍇", name: "Grapes 1kg", nameAr: "عنب ١ كجم", dept: "Fruit", price: 60, origin: "Egypt, Minya", aisle: "B2",
    text: "Seedless green grapes. Wash them. Then eat them before anyone sees the bowl.",
    textAr: "عنب أخضر بدون بذر. اغسله. وبعدين كله قبل ما حد يشوف الطبق." },
  { emoji: "🍊", name: "Oranges 1kg", nameAr: "برتقال ١ كجم", dept: "Fruit", price: 32, origin: "Egypt, Beheira", aisle: "B1",
    text: "Sweet navel oranges, great for juice. Peel one for your friend, lose a friend.",
    textAr: "برتقال أبو سرة حلو للعصير. قشّر واحدة لصاحبك، وإخسر صاحبك." },
  { emoji: "🥭", name: "Mango 1kg", nameAr: "مانجو ١ كجم", dept: "Fruit", price: 60, origin: "Egypt, Ismailia", aisle: "B3",
    text: "Ismailia mango season is short and loud. Eat it over the sink and accept your fate.",
    textAr: "موسم مانجو الإسماعيلية قصير ومزعج. كلها فوق الحوض واقبل مصيرك." },
  { emoji: "🍍", name: "Pineapple", nameAr: "أناناس", dept: "Fruit", price: 55, origin: "Imported", aisle: "B3",
    text: "Sweet, spiky and very sure of itself. We do not discuss pizza here.",
    textAr: "حلو وشوكي وواثق من نفسه. محدش بيتكلم عن البيتزا هنا." },
  { emoji: "🍈", name: "Guava 1kg", nameAr: "جوافة ١ كجم", dept: "Fruit", price: 34, origin: "Egypt, Qalyubia", aisle: "B3",
    text: "Fragrant guavas that you smell before you see them. Smells like a whole neighborhood in winter.",
    textAr: "جوافة ريحتها بتسبقها. ريحتها زي حي كامل في الشتاء." },
  { emoji: "🌴", name: "Fresh Dates 500g", nameAr: "بلح طازج ٥٠٠ جم", dept: "Fruit", price: 50, origin: "Egypt, Siwa", aisle: "B3",
    text: "Soft Siwa dates, honey sweet. Perfect after iftar or after a long walk to the fridge.",
    textAr: "بلح سيوة طري زي العسل. تمام بعد الفطار أو بعد مشوار طويل للتلاجة." },
  { emoji: "🍑", name: "Peaches 1kg", nameAr: "خوخ ١ كجم", dept: "Fruit", price: 48, origin: "Egypt, Beheira", aisle: "B2",
    text: "Soft summer peaches. Handle like a phone with a cracked screen.",
    textAr: "خوخ صيفي طري. اتعامل معاه زي موبايل شاشته مكسورة." },
  { emoji: "🍐", name: "Figs 500g", nameAr: "تين ٥٠٠ جم", dept: "Fruit", price: 70, origin: "Egypt, Matrouh", aisle: "B3",
    text: "Fragile Matrouh figs. They last about one day or one ride in a microbus.",
    textAr: "تين مطروح هش. بيعيش يوم واحد أو مشوار ميكروباص واحد." },
  { emoji: "🍒", name: "Prickly Pears (Teen Shawki) x6", nameAr: "تين شوكي ×٦", dept: "Fruit", price: 30, origin: "Egypt, Matrouh", aisle: "B3",
    text: "Peeled for you, because we like you and not because we care about your fingers.",
    textAr: "مقشر عشانك، لأننا بنحبك مش لأننا بنخاف على صوابعك." },
  { emoji: "🐔", name: "Chicken 1kg", nameAr: "فراخ ١ كجم", dept: "Meat", price: 175, origin: "Egypt, Local farm", aisle: "C1",
    text: "Whole fresh chicken, cleaned. Excellent roasted, boiled for rice, or discussed at length by your aunt.",
    textAr: "فرخة كاملة نضيفة. حلوة محمرة أو مسلوقة للرز، وخالتك هتعلق عليها كتير." },
  { emoji: "🥩", name: "Beef Steak 1kg", nameAr: "ستيك بقري ١ كجم", dept: "Meat", price: 450, origin: "Egypt, Local", aisle: "C1",
    text: "Boneless beef cuts. Medium rare requires courage, well done requires an elder's approval.",
    textAr: "قطع بقري خالية من العظم. المتوسط يحتاج شجاعة والمستوي كويس يحتاج موافقة الكبار." },
  { emoji: "🐑", name: "Lamb 1kg", nameAr: "ضأن ١ كجم", dept: "Meat", price: 525, origin: "Egypt, Local", aisle: "C2",
    text: "Fresh lamb for roasting and fattah. The butcher says he knows it personally.",
    textAr: "ضأن طازج للشوي والفتة. الجزار بيقول إنه يعرفه شخصياً." },
  { emoji: "🍖", name: "Beef Ribs 1kg", nameAr: "ريش بقري ١ كجم", dept: "Meat", price: 375, origin: "Egypt, Local", aisle: "C2",
    text: "Ribs for slow cooking. Takes hours, then vanishes in minutes.",
    textAr: "ريش للطبخ على نار هادية. بتاخد ساعات وبتخلص في دقايق." },
  { emoji: "🌭", name: "Sausages x10", nameAr: "سجق ×١٠", dept: "Meat", price: 160, origin: "Egypt, Local", aisle: "C3",
    text: "Beef sausages for frying and sandwiches, with a spicy kick. Eaten before they reach the plate.",
    textAr: "سجق بقري للتحمير والسندوتشات بحرارة خفيفة. بيتاكل قبل ما يوصل الطبق." },
  { emoji: "🥓", name: "Turkey Slices 200g", nameAr: "شرائح رومي ٢٠٠ جم", dept: "Meat", price: 95, origin: "Egypt, Local", aisle: "C3",
    text: "Sliced turkey for sandwiches. A deli favorite for people pretending to diet.",
    textAr: "رومي شرايح للسندوتشات. مفضل الناس اللي بتدّعي إنها في دايت." },
  { emoji: "🍖", name: "Beef Liver 500g", nameAr: "كبدة بقري ٥٠٠ جم", dept: "Meat", price: 120, origin: "Egypt, Alexandria", aisle: "C1",
    text: "Fresh liver, the Alexandria way with cumin and hot peppers. Not for the shy.",
    textAr: "كبدة طازة على الطريقة الإسكندراني بالكمون والشطة. مش للخجولين." },
  { emoji: "🥩", name: "Hawawshi Meat Mix 500g", nameAr: "حواوشي لحمة ٥٠٠ جم", dept: "Meat", price: 110, origin: "Egypt, Local", aisle: "C2",
    text: "Seasoned minced beef with onion and pepper, ready to stuff in bread. Bake until the kitchen smells like Friday.",
    textAr: "لحمة مفرومة متبلة بالبصل والفلفل جاهزة تتحشي في العيش. اخبزها لحد ما المطبخ يبقى ريحته جمعة." },
  { emoji: "🥩", name: "Kofta Mix 500g", nameAr: "كفتة ٥٠٠ جم", dept: "Meat", price: 130, origin: "Egypt, Local", aisle: "C2",
    text: "Seasoned minced meat for grilling, with parsley and onion. Takes a skewer and a patient father.",
    textAr: "لحمة مفرومة متبلة بالبقدونس والبصل للشوي. محتاجة سيخ وأب صبور." },
  { emoji: "🐟", name: "Fresh Fish 1kg", nameAr: "سمك طازج ١ كجم", dept: "Seafood", price: 225, origin: "Egypt, Alexandria", aisle: "D1",
    text: "Fresh bolti or mullet depending on the morning. Alexandria catch, delivered by a man named Reda who guarantees it.",
    textAr: "بوري أو بلطي حسب الصبح. صيد إسكندرية ويوصله راجل اسمه رضا ويضمنه." },
  { emoji: "🍤", name: "Shrimp 500g", nameAr: "جمبري ٥٠٠ جم", dept: "Seafood", price: 350, origin: "Egypt, Port Said", aisle: "D2",
    text: "Peeled medium shrimp, good for sayadeya and pasta. Small but opinionated.",
    textAr: "جمبري مقشر وسط للصيادية والمكرونة. صغير بس عنده رأي." },
  { emoji: "🦑", name: "Calamari 500g", nameAr: "كاليماري ٥٠٠ جم", dept: "Seafood", price: 250, origin: "Egypt, Alexandria", aisle: "D2",
    text: "Cleaned calamari rings for frying. Rubbery if you overcook it, like most people at 2 PM.",
    textAr: "حلقات كاليماري نضيفة للتحمير. بتبقى مطاطة لو سبتها كتير، زي أغلب الناس الساعة ٢." },
  { emoji: "🥫", name: "Tuna Can", nameAr: "تونة علبة", dept: "Seafood", price: 50, origin: "Imported", aisle: "D3",
    text: "Chunk tuna in oil. An emergency dinner for people who ran out of ideas.",
    textAr: "تونة قطع في الزيت. عشا طوارئ للي خلصت أفكاره." },
  { emoji: "🐟", name: "Salted Fesikh 500g", nameAr: "فسيخ ٥٠٠ جم", dept: "Seafood", price: 190, origin: "Egypt, Alexandria", aisle: "D3",
    text: "Salted mullet for Sham El Nessim. Opening the jar is a team decision. The neighbors will know.",
    textAr: "بوري مملح لشم النسيم. فتح البرطمان قرار جماعي. الجيران هيعرفوا." },
  { emoji: "🐟", name: "Sardines 1kg", nameAr: "سردين ١ كجم", dept: "Seafood", price: 140, origin: "Egypt, Alexandria", aisle: "D1",
    text: "Small, cheap and best grilled. The smell stays with the house until the next holiday.",
    textAr: "سردين صغير ورخيص وأحلى مشوي. ريحته بتفضل في البيت لحد العيد اللي جاي." },
  { emoji: "🥛", name: "Milk 1L", nameAr: "لبن ١ لتر", dept: "Dairy", price: 50, origin: "Egypt, Local", aisle: "E1",
    text: "Full cream milk, pasteurized. Passed its exam this morning.",
    textAr: "لبن كامل الدسم مبستر. نجح في امتحانه الصبح." },
  { emoji: "🧀", name: "White Cheese 250g", nameAr: "جبنة بيضاء ٢٥٠ جم", dept: "Dairy", price: 70, origin: "Egypt, Domiati", aisle: "E2",
    text: "Domiati white cheese, salty and soft, made for breakfast with tomato and tea. The most reliable member of the family.",
    textAr: "جبنة دمياطي مالحة وطرية للفطار مع طماطم وشاي. أكتر فرد موثوق في العيلة." },
  { emoji: "🥚", name: "Eggs x12", nameAr: "بيض ×١٢", dept: "Dairy", price: 120, origin: "Egypt, Local", aisle: "E1",
    text: "Farm eggs in a tray. Fresh enough to be scrambled, not fresh enough to be a promise.",
    textAr: "بيض مزارع في طبق. طازة كفاية للعجة، مش كفاية للوعد." },
  { emoji: "🧈", name: "Butter 200g", nameAr: "زبدة ٢٠٠ جم", dept: "Dairy", price: 105, origin: "Egypt, Local", aisle: "E1",
    text: "Salted butter. Makes every bread better and every doctor nervous.",
    textAr: "زبدة مملحة. بتحسّن أي عيش وبتوتّر أي دكتور." },
  { emoji: "🍶", name: "Yogurt 500g", nameAr: "زبادي ٥٠٠ جم", dept: "Dairy", price: 45, origin: "Egypt, Local", aisle: "E1",
    text: "Plain yogurt, thick and slightly sour. Cools down hot peppers and bad moods.",
    textAr: "زبادي سادة تخين وحامض شوية. بيبرّد الشطة والمزاج السيئ." },
  { emoji: "🧀", name: "Roumi Cheese 250g", nameAr: "جبنة رومي ٢٥٠ جم", dept: "Dairy", price: 150, origin: "Egypt, Local", aisle: "E2",
    text: "Aged Roumi cheese, sharp and salty. Grated on pasta, then disappears from the fridge.",
    textAr: "جبنة رومي معتّقة حادة ومالحة. بتتفرم على المكرونة وبتختفي من التلاجة." },
  { emoji: "🧀", name: "Mish 250g", nameAr: "مش ٢٥٠ جم", dept: "Dairy", price: 75, origin: "Egypt, Fayoum", aisle: "E3",
    text: "Fermented salty cheese for strong stomachs and stronger relatives. Keep it far away from your guests.",
    textAr: "جبنة مخمّرة مالحة للمعدة القوية والأقارب الأقوى. ابعدها عن الضيوف." },
  { emoji: "🧀", name: "Feta in Brine 500g", nameAr: "جبنة فيتا بالمحلول ٥٠٠ جم", dept: "Dairy", price: 100, origin: "Egypt, Local", aisle: "E2",
    text: "Soft cheese in brine, good with tomato, olive oil and bread. Sold with free arguments about salt.",
    textAr: "جبنة طرية في محلولها، حلوة مع طماطم وزيت وعيش. معاها خناقة ملح مجانية." },
  { emoji: "🍞", name: "Baladi Bread x5", nameAr: "عيش بلدي ×٥", dept: "Bakery", price: 15, origin: "Egypt, Local", aisle: "F1",
    text: "Whole-wheat baladi bread, subsidized spirit and warm from the oven. Disappears in the walk home.",
    textAr: "عيش بلدي أسمر، روح الدعم وطالع من الفرن سخن. بيخلص في الطريق للبيت." },
  { emoji: "🥐", name: "Croissants x4", nameAr: "كرواسون ×٤", dept: "Bakery", price: 100, origin: "Egypt, Local", aisle: "F1",
    text: "Butter croissants, flaky and fresh. They leave crumbs on the keyboard and a smile on the face.",
    textAr: "كرواسون بالزبدة هش وطازة. بيسيب فتافيت على الكيبورد وابتسامة على الوش." },
  { emoji: "🍰", name: "Cake Slice", nameAr: "قطعة كيكة", dept: "Bakery", price: 80, origin: "Egypt, Local", aisle: "F2",
    text: "Vanilla cake with cream. The slice is slightly smaller than your expectations.",
    textAr: "كيكة فانيليا بالكريمة. القطعة أصغر شوية من توقعاتك." },
  { emoji: "🍩", name: "Donuts x6", nameAr: "دونتس ×٦", dept: "Bakery", price: 110, origin: "Egypt, Local", aisle: "F2",
    text: "Glazed donuts, soft and sticky. A box of six is for sharing, in theory.",
    textAr: "دونتس مغطى بالجليز طري ولزج. علبة الستة للمشاركة، نظرياً." },
  { emoji: "🥧", name: "Feteer Meshaltet", nameAr: "فطير مشلتت", dept: "Bakery", price: 175, origin: "Egypt, Local", aisle: "F3",
    text: "Layered flaky pastry baked on order. Eat it with honey, cheese or both. Do not wear black.",
    textAr: "عجينة مورّقة بتتخبز على الطلب. كله بالعسل أو الجبنة أو الاتنين. متلبسش أسود." },
  { emoji: "🥙", name: "Hawawshi (ready)", nameAr: "حواوشي جاهز", dept: "Bakery", price: 90, origin: "Egypt, Local", aisle: "F3",
    text: "Baked bread stuffed with seasoned meat, hot and crisp. Best with a cold drink and no plans.",
    textAr: "عيش محشي بلحمة متبلة سخن ومقرمش. أحلى مع مشروب ساقع ومن غير مواعيد." },
  { emoji: "🍪", name: "Cookies 300g", nameAr: "بسكويت ٣٠٠ جم", dept: "Bakery", price: 75, origin: "Egypt, Local", aisle: "F2",
    text: "Butter cookies with chocolate chips. Calories do not count in the mall.",
    textAr: "بسكويت زبدة بقطع الشيكولاتة. السعرات مش بتتحسب في المول." },
  { emoji: "🍪", name: "Ghorayeba x12", nameAr: "غريبة ×١٢", dept: "Bakery", price: 150, origin: "Egypt, Local", aisle: "F2",
    text: "Melt-in-your-mouth butter cookies, a holiday classic. Do not breathe near them, or they vanish.",
    textAr: "كحك بالزبدة بيدوب في الفم، كلاسيكي في الأعياد. متتنفسش جنبها وإلا هتختفي." },
  { emoji: "🥖", name: "Aish Fino x6", nameAr: "عيش فينو ×٦", dept: "Bakery", price: 40, origin: "Egypt, Local", aisle: "F1",
    text: "Soft white rolls for sandwiches. Perfect for ful, falafel, or sneaking the last slice of cheese.",
    textAr: "عيش أبيض طري للسندوتشات. مثالي للفول أو الفلافل أو سرقة آخر شريحة جبنة." },
  { emoji: "🍚", name: "Rice 2kg", nameAr: "رز ٢ كجم", dept: "Pantry", price: 110, origin: "Egypt, Kafr El Sheikh", aisle: "G1",
    text: "Short-grain Egyptian rice, good for mahshi and with vermicelli. The secret is rinsing it. The other secret is the pot.",
    textAr: "رز مصري حبة قصيرة للمحشي وللرز بالشعرية. السر في غسيله. السر التاني في الحلة." },
  { emoji: "🍝", name: "Pasta 500g", nameAr: "مكرونة ٥٠٠ جم", dept: "Pantry", price: 35, origin: "Egypt, Local", aisle: "G1",
    text: "Standard macaroni. Good for bechamel, pasta salad and Thursday dinner.",
    textAr: "مكرونة عادية. حلوة للبشاميل وسلطة المكرونة وعشا الخميس." },
  { emoji: "🫒", name: "Olive Oil 1L", nameAr: "زيت زيتون ١ لتر", dept: "Pantry", price: 300, origin: "Egypt, Siwa", aisle: "G2",
    text: "Cold-pressed olive oil from Siwa groves. For salads, not for fighting.",
    textAr: "زيت زيتون بكر من بساتين سيوة. للسلطة، مش للخناق." },
  { emoji: "🧂", name: "Salt 1kg", nameAr: "ملح ١ كجم", dept: "Pantry", price: 15, origin: "Egypt, Local", aisle: "G2",
    text: "Fine table salt. Please do not salt it twice.",
    textAr: "ملح مائدة ناعم. من فضلك متملّحوش مرتين." },
  { emoji: "🍯", name: "Honey 500g", nameAr: "عسل ٥٠٠ جم", dept: "Pantry", price: 225, origin: "Egypt, Local", aisle: "G2",
    text: "Clover honey from Egyptian hives. Sticky, sweet and slightly expensive, like a good memory.",
    textAr: "عسل برسيم من خلايا مصرية. لزج وحلو وغالي شوية زي الذكرى الحلوة." },
  { emoji: "🥣", name: "Lentils 1kg", nameAr: "عدس ١ كجم", dept: "Pantry", price: 80, origin: "Egypt, Local", aisle: "G1",
    text: "Brown lentils for soup and koshari. Cooks fast, tastes slow.",
    textAr: "عدس أصفر للشوربة والكشري. بيستوي بسرعة وطعمه بيتأخر." },
  { emoji: "🥫", name: "Ful Medames Can", nameAr: "فول مدمس علبة", dept: "Pantry", price: 30, origin: "Egypt, Local", aisle: "G3",
    text: "Ready fava beans with a hint of cumin. Add oil, lemon and chopped tomato. Breakfast of champions and the broke.",
    textAr: "فول جاهز بنفحة كمون. حط عليه زيت وليمون وطماطم. فطار الأبطال وغير القادرين." },
  { emoji: "🌿", name: "Ta'ameya Mix 400g", nameAr: "خلطة طعمية ٤٠٠ جم", dept: "Pantry", price: 70, origin: "Egypt, Local", aisle: "G3",
    text: "Fava bean mix with herbs for homemade ta'ameya. Add water, form and fry. Do not call it falafel in front of Alexandria.",
    textAr: "فول بالأعشاب لطعمية البيت. زوّد مية وشكّل وحمّر. متقولش فلافل قدام إسكندرية." },
  { emoji: "🍲", name: "Koshari Kit", nameAr: "علبة كشري", dept: "Pantry", price: 125, origin: "Egypt, Cairo", aisle: "G3",
    text: "Rice, lentils, macaroni, fried onions and tomato sauce, packed in one bag. Cairo's national dish with homework attached.",
    textAr: "رز وعدس ومكرونة وبصل محمر وصلصة طماطم في كيس واحد. الأكلة القومية للقاهرة وفيها واجب مدرسي." },
  { emoji: "🌶️", name: "Dukkah 150g", nameAr: "دقة ١٥٠ جم", dept: "Pantry", price: 95, origin: "Egypt, Local", aisle: "G3",
    text: "Crushed nuts and spices for dipping bread in oil. A crunchy mix with a lot of personality.",
    textAr: "مكسرات مجروشة وتوابل لغمس العيش في الزيت. مقرمشة وليها شخصية." },
  { emoji: "🧈", name: "Ghee (Samna Baladi) 500g", nameAr: "سمنة بلدي ٥٠٠ جم", dept: "Pantry", price: 275, origin: "Egypt, Local", aisle: "G2",
    text: "Traditional clarified butter, golden and heavy. A small spoon changes the whole pot.",
    textAr: "سمن مصفّى تقليدي دهبي وتقيل. معلقة صغيرة بتغيّر الحلة كلها." },
  { emoji: "🥜", name: "Tahini 400g", nameAr: "طحينة ٤٠٠ جم", dept: "Pantry", price: 160, origin: "Egypt, Local", aisle: "G2",
    text: "Smooth sesame paste for sauces and dips. Stir hard, because it separates and so do friendships.",
    textAr: "عجينة سمسم ناعمة للصلصات والغموس. قلّبها جامد لأنها بتتفصل زي الأصحاب." },
  { emoji: "🍬", name: "Halawa Tahiniya 350g", nameAr: "حلاوة طحينية ٣٥٠ جم", dept: "Pantry", price: 90, origin: "Egypt, Local", aisle: "G2",
    text: "Sesame halva, crumbly and sweet. Goes with bread, with tea, and with no shame at all.",
    textAr: "حلاوة سمسم هشة وحلوة. مع العيش ومع الشاي وبدون خجل." },
  { emoji: "🍯", name: "Black Molasses (Asal Eswed) 400g", nameAr: "عسل أسود ٤٠٠ جم", dept: "Pantry", price: 75, origin: "Egypt, Local", aisle: "G2",
    text: "Sugarcane molasses, dark and sticky. Mix it with tahini on bread and call it dessert.",
    textAr: "عسل قصب غامق ولزج. اخلطه بطحينة على عيش وسمّيه حلو." },
  { emoji: "🌱", name: "Fenugreek (Helba) 250g", nameAr: "حلبة ٢٥٠ جم", dept: "Pantry", price: 50, origin: "Egypt, Local", aisle: "G3",
    text: "Dried fenugreek for the drink your grandmother swears by. Tastes bitter, feels wise.",
    textAr: "حلبة ناشفة للمشروب اللي جدتك بتحلف عليه. مُرّ وبيحسسك إنك حكيم." },
  { emoji: "🥫", name: "Fava Beans Dry 1kg", nameAr: "فول ناشف ١ كجم", dept: "Pantry", price: 85, origin: "Egypt, Local", aisle: "G1",
    text: "Dried fava beans for slow cooked ful. Soak overnight and forgive yourself in the morning.",
    textAr: "فول ناشف للمدمس على نار هادية. انقعه بالليل وسامح نفسك الصبح." },
  { emoji: "🧃", name: "Orange Juice 1L", nameAr: "عصير برتقال ١ لتر", dept: "Drinks", price: 85, origin: "Egypt, Local", aisle: "H1",
    text: "Pure orange juice from Egyptian oranges, not from concentrate. The pulp is free and will not be explained.",
    textAr: "عصير برتقال طبيعي من برتقال مصري مش مركّز. اللب مجاني ومش هنفسّره." },
  { emoji: "🍵", name: "Iced Tea 500ml", nameAr: "آيس تي ٥٠٠ مل", dept: "Drinks", price: 30, origin: "Egypt, Local", aisle: "H1",
    text: "Peach flavored iced tea. Sweet enough to get you through two meetings.",
    textAr: "آيس تي بنكهة الخوخ. حلو كفاية يعدّيك اجتماعين." },
  { emoji: "☕", name: "Coffee 250g", nameAr: "قهوة ٢٥٠ جم", dept: "Drinks", price: 200, origin: "Egypt, Local", aisle: "H2",
    text: "Dark ground coffee for a Turkish pot. Strong and black, served with sugar and opinions.",
    textAr: "بن محوّج غامق للكنكة التركي. قوي وأسود وبيتقدم بسكر وآراء." },
  { emoji: "🍵", name: "Tea 100 bags", nameAr: "شاي ١٠٠ كيس", dept: "Drinks", price: 120, origin: "Egypt, Local", aisle: "H2",
    text: "Black tea bags, strong and cheap. The reason for every family gathering.",
    textAr: "أكياس شاي أسود قوي ورخيص. سبب كل لمّة عيلة." },
  { emoji: "💧", name: "Water 6 x 1.5L", nameAr: "مياه ٦ × ١٫٥ لتر", dept: "Drinks", price: 75, origin: "Egypt, Local", aisle: "H3",
    text: "Mineral water in a six pack. Wet. Do not expect more.",
    textAr: "مياه معدنية في ستة. مبلولة. متتوقعش أكتر." },
  { emoji: "🥤", name: "Cola 2L", nameAr: "كولا ٢ لتر", dept: "Drinks", price: 65, origin: "Imported", aisle: "H3",
    text: "Fizzy cola, ice cold. Bubbly and bad for you, a true friend.",
    textAr: "كولا غازية ساقعة. فوّارة ومضرة، صديق حقيقي." },
  { emoji: "🌺", name: "Karkade (Hibiscus) 150g", nameAr: "كركديه ١٥٠ جم", dept: "Drinks", price: 90, origin: "Egypt, Aswan", aisle: "H2",
    text: "Dried hibiscus flowers from Aswan. Brew it hot or cold, red as a wedding banner. Your cousin will ask for the recipe.",
    textAr: "كركديه ناشف من أسوان. اتعمل سخن أو ساقع، أحمر زي شريط فرح. ابن عمك هيطلب الوصفة." },
  { emoji: "🥤", name: "Sugarcane Juice 1L", nameAr: "عصير قصب ١ لتر", dept: "Drinks", price: 60, origin: "Egypt, Upper Egypt", aisle: "H1",
    text: "Fresh pressed sugarcane juice, cold and green. Sweet enough to date.",
    textAr: "عصير قصب معصور طازة، ساقع وأخضر. حلو لدرجة ممكن تتجوزه." },
  { emoji: "🥛", name: "Sobia 1L", nameAr: "سوبيا ١ لتر", dept: "Drinks", price: 70, origin: "Egypt, Cairo", aisle: "H1",
    text: "Coconut and milk drink popular in Ramadan. Thick, white and unreasonably refreshing.",
    textAr: "مشروب جوز هند ولبن مشهور في رمضان. تقيل وأبيض ومنعش بشكل غير منطقي." },
  { emoji: "🧃", name: "Tamarind Drink (Tamr Hindi) 1L", nameAr: "تمر هندي ١ لتر", dept: "Drinks", price: 65, origin: "Egypt, Cairo", aisle: "H1",
    text: "Sour and sweet tamarind drink, a Ramadan table classic. Your face will do something you cannot control.",
    textAr: "مشروب تمر هندي حامض وحلو، كلاسيكي على سفرة رمضان. وشك هيعمل حاجة مش هتتحكم فيها." },
  { emoji: "🍵", name: "Sahlab Mix 200g", nameAr: "خلطة سحلب ٢٠٠ جم", dept: "Drinks", price: 100, origin: "Egypt, Local", aisle: "H2",
    text: "Hot milky winter drink with nuts and cinnamon. Burns your tongue, saves your night.",
    textAr: "مشروب شتوي سخن بالمكسرات والقرفة. بيحرق لسانك وبينقذ ليلتك." },
  { emoji: "🍫", name: "Chocolate Bar", nameAr: "لوح شيكولاتة", dept: "Candy & Snacks", price: 35, origin: "Imported", aisle: "I1",
    text: "Milk chocolate bar, thick and sweet. It melts at the first sight of a pocket.",
    textAr: "لوح شيكولاتة بالحليب تقيل وحلو. بيدوب أول ما يشوف جيب." },
  { emoji: "🍬", name: "Lollipops x10", nameAr: "مصاصات ×١٠", dept: "Candy & Snacks", price: 50, origin: "Egypt, Local", aisle: "I1",
    text: "Fruit flavored lollipops in a bag. Good for kids, bad for dentists, great for bribery.",
    textAr: "مصاصات بنكهات فواكه في كيس. حلوة للأطفال وسيئة للدكاترة وممتازة للرشوة." },
  { emoji: "🍬", name: "Hard Candy Bag 300g", nameAr: "كيس حلويات مشكلة ٣٠٠ جم", dept: "Candy & Snacks", price: 60, origin: "Egypt, Local", aisle: "I1",
    text: "Mixed hard candy, the kind your grandmother keeps in a purse. Found everywhere, mostly in a bowl.",
    textAr: "حلوى صلبة مشكلة، اللي جدتك بتشيلها في شنطتها. موجودة في كل مكان، أغلبها في طبق." },
  { emoji: "🍭", name: "Cotton Candy", nameAr: "غزل البنات", dept: "Candy & Snacks", price: 50, origin: "Egypt, Local", aisle: "I1",
    text: "Spun sugar on a stick, pink and soft. A cloud for people with no teeth worries.",
    textAr: "سكر مغزول على عود، وردي وطري. سحابة للناس اللي مش قلقانة على أسنانها." },
  { emoji: "🍫", name: "Chocolate Wafer x6", nameAr: "ويفر شيكولاتة ×٦", dept: "Candy & Snacks", price: 55, origin: "Egypt, Local", aisle: "I2",
    text: "Crunchy wafers with chocolate cream. The crunch is audible from two rooms away.",
    textAr: "ويفر مقرمش بكريمة الشيكولاتة. القرمشة بتتسمع من أوضتين." },
  { emoji: "🍫", name: "Hazelnut Spread 350g", nameAr: "كريمة بندق ٣٥٠ جم", dept: "Candy & Snacks", price: 150, origin: "Imported", aisle: "I2",
    text: "Chocolate hazelnut spread. Do not look in the jar after midnight.",
    textAr: "كريمة شيكولاتة وبندق. متبصش في البرطمان بعد نص الليل." },
  { emoji: "🍬", name: "Gummy Bears 200g", nameAr: "جيلي دببة ٢٠٠ جم", dept: "Candy & Snacks", price: 50, origin: "Imported", aisle: "I1",
    text: "Fruity gummy bears. They scream silently when you chew them.",
    textAr: "دببة جيلي بالفواكه. بتصرخ بصمت لما بتمضغها." },
  { emoji: "🍿", name: "Popcorn 100g", nameAr: "فشار ١٠٠ جم", dept: "Candy & Snacks", price: 40, origin: "Egypt, Local", aisle: "I3",
    text: "Salted popcorn, ready to eat. Perfect for movie night and falling asleep halfway through.",
    textAr: "فشار مملح جاهز. تمام لليلة الفيلم والنوم في نصها." },
  { emoji: "🥔", name: "Potato Chips Family Bag", nameAr: "شيبسي عيلة", dept: "Candy & Snacks", price: 60, origin: "Egypt, Local", aisle: "I3",
    text: "Salted potato chips in a family size bag. The family consists of one person.",
    textAr: "شيبسي مملح في كيس عيلة. العيلة فيها فرد واحد." },
  { emoji: "🌽", name: "Chips Spicy Corn Puffs", nameAr: "شيبسي ذرة حار", dept: "Candy & Snacks", price: 20, origin: "Egypt, Local", aisle: "I3",
    text: "Cheap crunchy snack with orange dust. Leaves your fingers orange for three days.",
    textAr: "سناك مقرمش رخيص بتراب برتقالي. بيسيب صوابعك برتقالي تلات أيام." },
  { emoji: "🥜", name: "Peanuts 250g", nameAr: "فول سوداني ٢٥٠ جم", dept: "Candy & Snacks", price: 80, origin: "Egypt, Local", aisle: "I3",
    text: "Roasted salted peanuts in a bag. Ideal for movie nights and silent group chats.",
    textAr: "فول سوداني محمص مملح في كيس. مناسب لليالي الأفلام والجروبات الصامتة." },
  { emoji: "🥜", name: "Lupini Beans (Termis) 250g", nameAr: "ترمس ٢٥٠ جم", dept: "Candy & Snacks", price: 25, origin: "Egypt, Local", aisle: "I3",
    text: "Salted lupini beans in a bag, a classic street snack. Peel, eat, repeat, regret.",
    textAr: "ترمس مملح في كيس، سناك شارع كلاسيكي. قشّر وكُل وكرر وندم." },
  { emoji: "🌻", name: "Sunflower Seeds (Lib Soda) 250g", nameAr: "لب سوبر ٢٥٠ جم", dept: "Candy & Snacks", price: 45, origin: "Egypt, Local", aisle: "I3",
    text: "Salted seeds for hours of cracking and zero hours of productivity.",
    textAr: "لب مملح لساعات من التكسير وصفر ساعات إنتاجية." },
  { emoji: "🍫", name: "Cookie Sandwich Box x12", nameAr: "علبة بسكويت ساندوتش ×١٢", dept: "Candy & Snacks", price: 70, origin: "Egypt, Local", aisle: "I2",
    text: "Cream sandwich cookies in a box. The twist method is up to you, the judgment comes from others.",
    textAr: "بسكويت بالكريمة في علبة. طريقة التفكيك عليك، والحكم على الناس." },
  { emoji: "🍬", name: "Turkish Delight 300g", nameAr: "راحة ٣٠٠ جم", dept: "Candy & Snacks", price: 110, origin: "Egypt, Local", aisle: "I1",
    text: "Soft rose and lemon cubes dusted with sugar. Looks elegant until you hold the box.",
    textAr: "مكعبات لوكوم بالورد والليمون مغطاة بالسكر. شكلها أنيق لحد ما تمسك العلبة." },
  { emoji: "🍮", name: "Egyptian Corner Sweets Mix 500g", nameAr: "علبة حلويات شرقي ٥٠٠ جم", dept: "Egyptian Corner", price: 225, origin: "Egypt, Cairo", aisle: "J1",
    text: "A box of mixed small sweets from a Cairo bakery. Hand it to a guest, and it becomes a family event.",
    textAr: "علبة حلويات صغيرة مشكلة من فرن قاهري. إدّيها لضيف وتتحول لحدث عائلي." },
  { emoji: "🍮", name: "Basbousa Tray", nameAr: "صينية بسبوسة", dept: "Egyptian Corner", price: 200, origin: "Egypt, Cairo", aisle: "J1",
    text: "Semolina cake soaked in syrup, with an almond on every square. Served in squares, argued about in corners.",
    textAr: "كيكة سميد غرقانة في الشربات بلوزة فوق كل مربع. بتتقدم مربعات وبتتخانق في الأركان." },
  { emoji: "🥮", name: "Konafa Tray", nameAr: "صينية كنافة", dept: "Egyptian Corner", price: 250, origin: "Egypt, Cairo", aisle: "J1",
    text: "Crisp konafa with cream or nuts and cold syrup. Eat it hot or regret it cold.",
    textAr: "كنافة مقرمشة بالقشطة أو المكسرات وشربات ساقع. كلها سخنة وإلا هتندم وهي ساقعة." },
  { emoji: "🍮", name: "Om Ali Mix 400g", nameAr: "خلطة أم علي ٤٠٠ جم", dept: "Egyptian Corner", price: 125, origin: "Egypt, Cairo", aisle: "J1",
    text: "Pastry, milk and nuts, ready to bake. Dessert that has its own fan club and a long meeting.",
    textAr: "عجينة ولبن ومكسرات جاهزة للفرن. حلو ليه جمهور واجتماع طويل." },
  { emoji: "🥣", name: "Rice Pudding (Roz Bel Laban) x3", nameAr: "رز بلبن ×٣", dept: "Egyptian Corner", price: 75, origin: "Egypt, Cairo", aisle: "J2",
    text: "Creamy cups topped with cinnamon. Good for hot days and bad days.",
    textAr: "أكواب كريمي بقرفة. حلو للأيام الحر والأيام الوحشة." },
  { emoji: "🍲", name: "Fattah Kit", nameAr: "علبة فتة", dept: "Egyptian Corner", price: 240, origin: "Egypt, Cairo", aisle: "J2",
    text: "Rice, crispy bread, garlic vinegar sauce and tomato. Eid starts when the pot opens.",
    textAr: "رز وعيش مقرمش وصلصة ثوم وخل وطماطم. العيد بيبدأ لما تتفتح الحلة." },
  { emoji: "🥘", name: "Mahshi Kit (Vine Leaves)", nameAr: "علبة محشي ورق عنب", dept: "Egyptian Corner", price: 195, origin: "Egypt, Cairo", aisle: "J2",
    text: "Grape leaves, rice stuffing and spices. Takes three hours and everyone claims credit.",
    textAr: "ورق عنب وحشو رز وتوابل. بتاخد ٣ ساعات والكل بيقول إنه عمله." },
  { emoji: "🥣", name: "Koshary Plate (Ready)", nameAr: "طبق كشري (جاهز)", dept: "Egyptian Corner", price: 60, origin: "Egypt, Cairo", aisle: "J2",
    text: "Rice, pasta, lentils, chickpeas, fried onions and spicy sauce. Ask for extra sauce and a second plate for later.",
    textAr: "رز ومكرونة وعدس وحمص وبصل محمر وصلصة حارة. اطلب شطة زيادة وطبق تاني للبعدين." },
  { emoji: "🌶️", name: "Dakka Sauce 250ml", nameAr: "صلصة دقة ٢٥٠ مل", dept: "Egyptian Corner", price: 50, origin: "Egypt, Cairo", aisle: "J3",
    text: "Tomato garlic sauce with vinegar and cumin. Sharp, sour and very Egyptian.",
    textAr: "صلصة طماطم بالتوم والخل والكمون. حادة وحامضة ومصرية جداً." },
  { emoji: "🥬", name: "Pickles Mix 1kg", nameAr: "مخلل مشكل ١ كجم", dept: "Egyptian Corner", price: 85, origin: "Egypt, Cairo", aisle: "J3",
    text: "Pickled cucumbers, carrots, lemons and turnips in a jar. The turnip is pink for no reason that science can explain.",
    textAr: "خيار وجزر وليمون ولفت مخلل في برطمان. اللفت وردي ومفيش عالم يعرف ليه." },
  { emoji: "🍋", name: "Pickled Lemons 500g", nameAr: "ليمون مخلل ٥٠٠ جم", dept: "Egyptian Corner", price: 70, origin: "Egypt, Alexandria", aisle: "J3",
    text: "Salty pickled lemon, very sour. Good with fish, and with revenge.",
    textAr: "ليمون مخلل مالح وحامض جداً. حلو مع السمك ومع الانتقام." },
  { emoji: "🧺", name: "Egyptian Cotton Towel", nameAr: "فوطة قطن مصري", dept: "Egyptian Corner", price: 450, origin: "Egypt, Mahalla", aisle: "J4",
    text: "Thick towel made with Egyptian cotton, soft and heavy. Good enough to be loved, bad enough to be stolen from the gym.",
    textAr: "فوطة تقيلة من القطن المصري ناعمة وتقيلة. حلوة كفاية تتحب، وسيئة كفاية تتسرق من الجيم." },
  { emoji: "🧿", name: "Blue Eye Charm", nameAr: "خرزة عين زرقا", dept: "Egyptian Corner", price: 25, origin: "Egypt, Cairo", aisle: "J4",
    text: "Small blue eye charm for protection against envy. Not tested on your cousin.",
    textAr: "خرزة عين زرقا صغيرة للحماية من الحسد. لم تُجرّب على ابن عمك." },
  { emoji: "🏺", name: "Papyrus Bookmark", nameAr: "فاصل كتاب بردي", dept: "Egyptian Corner", price: 50, origin: "Egypt, Cairo", aisle: "J4",
    text: "Papyrus style bookmark with a pharaoh print. Made for tourists, loved by locals who hide it.",
    textAr: "فاصل كتاب بشكل ورق البردي وصورة فرعون. معمول للسياح ومحبوب من المصريين اللي بيخبّوه." },
  { emoji: "🪔", name: "Ramadan Lantern (Fanous)", nameAr: "فانوس رمضان", dept: "Egyptian Corner", price: 300, origin: "Egypt, Cairo", aisle: "J4",
    text: "Metal and glass fanous with a small light. Lights up the balcony and a surprising amount of nostalgia.",
    textAr: "فانوس معدن وزجاج بنور صغير. بينوّر البلكونة وكمية مش طبيعية من الحنين." },
  { emoji: "🛍️", name: "Reusable Mall Bag", nameAr: "شنطة المول القماش", dept: "Egyptian Corner", price: 25, origin: "Egypt, Local", aisle: "J4",
    text: "Strong cloth bag with a mall logo. Holds six kilos of tomatoes and one terrible secret.",
    textAr: "شنطة قماش قوية بلوجو المول. بتشيل ست كيلو طماطم وسر رهيب واحد." },
  { emoji: "🍢", name: "Qatayef Mix 500g", nameAr: "خلطة قطايف ٥٠٠ جم", dept: "Egyptian Corner", price: 65, origin: "Egypt, Cairo", aisle: "J1",
    text: "Ready batter for Ramadan qatayef, stuffed with nuts or cream. Folding them is a team sport with no referee.",
    textAr: "عجينة قطايف جاهزة لرمضان، بتتحشي مكسرات أو قشطة. تطبيقها رياضة جماعية من غير حكم." },
  { emoji: "🍩", name: "Balah El Sham x6", nameAr: "بلح الشام ×٦", dept: "Egyptian Corner", price: 45, origin: "Egypt, Cairo", aisle: "J1",
    text: "Fried choux fingers soaked in syrup. Crisp outside, sticky outside again, somehow.",
    textAr: "أصابع عجين محمرة غرقانة في الشربات. مقرمشة من برة ولزجة من برة تاني، بطريقة ما." },
  { emoji: "🥛", name: "Mahalabia Mix 250g", nameAr: "خلطة مهلبية ٢٥٠ جم", dept: "Egyptian Corner", price: 28, origin: "Egypt, Cairo", aisle: "J2",
    text: "Milk pudding mix, just add milk and stir without stopping. Quitting halfway is not an option.",
    textAr: "مسحوق مهلبية، ضيف لبن وقلّب من غير ما تقف. التوقف في النص مش وارد." },
  { emoji: "🍪", name: "Kahk Box 500g", nameAr: "علبة كحك ٥٠٠ جم", dept: "Egyptian Corner", price: 180, origin: "Egypt, Cairo", aisle: "J1",
    text: "Eid kahk with date or nut filling, dusted with sugar. The box lasts until the first guest.",
    textAr: "كحك العيد بالعجوة أو المكسرات ومرشوش بالسكر. العلبة بتعيش لحد أول ضيف." },
  { emoji: "♟️", name: "Tawla (Backgammon) Set", nameAr: "طاولة زهر", dept: "Egyptian Corner", price: 350, origin: "Egypt, Cairo", aisle: "J4",
    text: "Wooden backgammon board, the café classic. The dice are honest. The players are not.",
    textAr: "طاولة خشب، كلاسيكية القهوة. الزهر أمين. واللاعيبة لأ." },
  { emoji: "🫖", name: "Tea Glass Set x6", nameAr: "طقم كبايات شاي ×٦", dept: "Egyptian Corner", price: 120, origin: "Egypt, Local", aisle: "J4",
    text: "Small tea glasses with a gold rim, the kind used at every gathering. One always goes missing, usually the best one.",
    textAr: "كبايات شاي صغيرة بحلقة دهب، زي اللي في كل لمّة. واحدة بتتوه دايماً، وغالباً أحلاهم." },
  { emoji: "🥘", name: "Makhrata (Molokhia Knife)", nameAr: "مخرطة ملوخية", dept: "Egyptian Corner", price: 85, origin: "Egypt, Cairo", aisle: "J4",
    text: "The curved two-handle blade used to chop molokhia. Rocks back and forth with a rhythm your neighbors know.",
    textAr: "السكينة المقوسة بإيدين لتقطيع الملوخية. بتتهز بإيقاع الجيران حافظينه." },
  { emoji: "🧂", name: "Siwa Salt Lamp", nameAr: "أباجورة ملح سيوة", dept: "Egyptian Corner", price: 220, origin: "Egypt, Siwa", aisle: "J4",
    text: "Hand-cut salt lamp from Siwa with a warm orange glow. Does nothing scientific, looks great on a shelf.",
    textAr: "أباجورة ملح مقطوعة بإيد من سيوة بنور برتقالي دافي. مش بتعمل حاجة علمية، بس شكلها حلو على الرف." },
  { emoji: "🍽️", name: "Brass Tray from Khan El Khalili", nameAr: "صينية نحاس من خان الخليلي", dept: "Egyptian Corner", price: 400, origin: "Egypt, Cairo", aisle: "J4",
    text: "Engraved brass tray, heavy and shiny. Comes with a bargaining story and no discount.",
    textAr: "صينية نحاس محفورة تقيلة ولمعة. بتيجي مع حكاية فصال من غير خصم." },
  { emoji: "🐈", name: "Bastet Cat Statue", nameAr: "تمثال القطة باستت", dept: "Egyptian Corner", price: 150, origin: "Egypt, Giza", aisle: "J4",
    text: "Small resin cat statue in the ancient style. Judges you from the shelf, silently, like the original.",
    textAr: "تمثال قطة صغير بالطراز القديم. بيحاسبك من على الرف بصمت زي الأصلي." },
  { emoji: "🍕", name: "Pizza Margherita (Frozen)", nameAr: "بيتزا مارجريتا (مجمدة)", dept: "Frozen", price: 95, origin: "Egypt, Local", aisle: "K1",
    text: "Thin crust pizza with tomato and mozzarella. Ready in 12 minutes, gone in 3.",
    textAr: "بيتزا عجينة رفيعة بالطماطم والموتزاريلا. جاهزة في ١٢ دقيقة وبتخلص في ٣." },
  { emoji: "🍟", name: "Frozen Fries 1kg", nameAr: "بطاطس مجمدة ١ كجم", dept: "Frozen", price: 75, origin: "Egypt, Local", aisle: "K1",
    text: "Straight cut fries for the oven or the fryer. The bag is always emptier than the kid says.",
    textAr: "بطاطس مقطعة للفرن أو القلاية. الكيس دايماً أفرغ مما الولد بيقول." },
  { emoji: "🍨", name: "Vanilla Ice Cream 1L", nameAr: "آيس كريم فانيليا ١ لتر", dept: "Frozen", price: 85, origin: "Egypt, Local", aisle: "K2",
    text: "Creamy vanilla in a tub, good with everything and nothing. The spoon appears from nowhere.",
    textAr: "فانيليا كريمي في علبة، حلو مع كل حاجة ومن غير حاجة. المعلقة بتظهر من العدم." },
  { emoji: "🥟", name: "Frozen Sambousek x20", nameAr: "سمبوسك مجمد ×٢٠", dept: "Frozen", price: 110, origin: "Egypt, Local", aisle: "K1",
    text: "Cheese and meat sambousek ready to fry. Ramadan wants these, so does your cousin.",
    textAr: "سمبوسك جبنة ولحمة جاهز للتحمير. رمضان عايزه وابن عمك كمان." },
  { emoji: "🥬", name: "Frozen Molokhia 400g", nameAr: "ملوخية مجمدة ٤٠٠ جم", dept: "Frozen", price: 35, origin: "Egypt, Menoufia", aisle: "K2",
    text: "Cleaned and chopped, frozen at its best. For when the market is far and the craving is close.",
    textAr: "منضفة ومفرومة ومجمدة في أحسن حالاتها. لما السوق بعيد والشهوة قريبة." },
  { emoji: "🧼", name: "Dish Soap 1L", nameAr: "سائل أطباق ١ لتر", dept: "Household & Cleaning", price: 45, origin: "Egypt, Local", aisle: "L1",
    text: "Lemon scented dish soap that cuts grease. Wash everything except the pan your mother says not to touch.",
    textAr: "سائل أطباق بريحة الليمون بيشيل الدهون. اغسل كل حاجة إلا الطاسة اللي أمك قالت متلمسهاش." },
  { emoji: "🧴", name: "Floor Cleaner 2L", nameAr: "منظف أرضيات ٢ لتر", dept: "Household & Cleaning", price: 70, origin: "Egypt, Local", aisle: "L1",
    text: "Pine scented floor cleaner for tiles. The smell announces that cleaning happened.",
    textAr: "منظف أرضيات بريحة الصنوبر للسيراميك. الريحة بتعلن إن النضافة حصلت." },
  { emoji: "🧺", name: "Laundry Powder 3kg", nameAr: "مسحوق غسيل ٣ كجم", dept: "Household & Cleaning", price: 160, origin: "Egypt, Local", aisle: "L2",
    text: "Powder for top-load machines and hand washing. Ten wash days in one bag and one family argument.",
    textAr: "مسحوق للغسالات الفوق والغسيل باليد. عشر غسلات في كيس وخناقة عيلة واحدة." },
  { emoji: "🧻", name: "Tissue Box x5", nameAr: "علب مناديل ×٥", dept: "Household & Cleaning", price: 60, origin: "Egypt, Local", aisle: "L2",
    text: "Soft facial tissue, five boxes. Disappears faster at weddings and during colds.",
    textAr: "مناديل ناعمة، خمس علب. بتخلص أسرع في الأفراح وفي البرد." },
  { emoji: "🧽", name: "Sponges x6", nameAr: "ليف أطباق ×٦", dept: "Household & Cleaning", price: 25, origin: "Egypt, Local", aisle: "L1",
    text: "Two-sided kitchen sponges. Lasts a week before developing feelings.",
    textAr: "ليف مطبخ وش وضهر. بيعيش أسبوع قبل ما يطلّع مشاعر." },
  { emoji: "🗑️", name: "Trash Bags x30", nameAr: "أكياس زبالة ×٣٠", dept: "Household & Cleaning", price: 40, origin: "Egypt, Local", aisle: "L2",
    text: "Strong black bags with a tie. Holds exactly one more thing than it should.",
    textAr: "أكياس سودا قوية بيها رباط. بتشيل حاجة زيادة واحدة بالظبط عن اللازم." },
  { emoji: "🪥", name: "Toothpaste 100ml", nameAr: "معجون أسنان ١٠٠ مل", dept: "Beauty & Care", price: 40, origin: "Egypt, Local", aisle: "M1",
    text: "Mint toothpaste with fluoride. Dentist-approved, tested on nobody we know.",
    textAr: "معجون بالنعناع والفلورايد. موصى به من الدكاترة ومجرّب على ناس مانعرفهمش." },
  { emoji: "🧴", name: "Shampoo 400ml", nameAr: "شامبو ٤٠٠ مل", dept: "Beauty & Care", price: 85, origin: "Egypt, Local", aisle: "M1",
    text: "Everyday shampoo for normal hair. The bottle is bigger than the hair you have left.",
    textAr: "شامبو يومي للشعر العادي. العلبة أكبر من الشعر اللي فاضل عندك." },
  { emoji: "🧼", name: "Soap Bar x4", nameAr: "صابون ×٤", dept: "Beauty & Care", price: 45, origin: "Egypt, Local", aisle: "M1",
    text: "Plain white soap bars. Smells like a grandmother's bathroom in the best way.",
    textAr: "صابون أبيض سادة. ريحته زي حمّام الجدة بأحسن معنى." },
  { emoji: "🧴", name: "Hand Cream 75ml", nameAr: "كريم يدين ٧٥ مل", dept: "Beauty & Care", price: 50, origin: "Egypt, Local", aisle: "M2",
    text: "Light cream for dry hands. Helps in winter and in the exam hall.",
    textAr: "كريم خفيف للإيد الناشفة. بيفيد في الشتا وفي لجنة الامتحان." },
  { emoji: "🌸", name: "Perfume Oil (Musk) 10ml", nameAr: "زيت عطر مسك ١٠ مل", dept: "Beauty & Care", price: 90, origin: "Egypt, Cairo", aisle: "M2",
    text: "Alcohol-free musk oil in a small glass bottle. Lasts all day, announces you before you enter.",
    textAr: "زيت مسك بدون كحول في قارورة صغيرة. بيفضل اليوم كله وبيعلن وصولك قبل ما تدخل." },
  { emoji: "🪒", name: "Razor x3", nameAr: "مكن حلاقة ×٣", dept: "Beauty & Care", price: 35, origin: "Imported", aisle: "M2",
    text: "Disposable razors with a pivot head. Sharp, short-lived and lonely in the bathroom.",
    textAr: "مكن حلاقة بتتاخد وبتترمي براس متحركة. حادة وعمرها قصير ووحيدة في الحمام." },
  { emoji: "🧴", name: "Sunscreen SPF 50", nameAr: "واقي شمس ٥٠", dept: "Beauty & Care", price: 130, origin: "Imported", aisle: "M2",
    text: "Water-resistant sunscreen for Alexandria beaches. Skipped by everyone until day two.",
    textAr: "واقي شمس مقاوم للمياه لشواطئ إسكندرية. الكل بيتجاهله لحد اليوم التاني." },
  { emoji: "📱", name: "Phone Charger 20W", nameAr: "شاحن موبايل ٢٠ وات", dept: "Electronics", price: 250, origin: "Imported", aisle: "N1",
    text: "Fast wall charger with a USB-C port. Works until you really need it.",
    textAr: "شاحن حيطة سريع بمدخل USB-C. شغّال لحد ما تحتاجه فعلاً." },
  { emoji: "🔌", name: "USB-C Cable 1m", nameAr: "كابل USB-C ١ متر", dept: "Electronics", price: 90, origin: "Imported", aisle: "N1",
    text: "Braided cable for charging and data. One of three you will own and lose.",
    textAr: "كابل مجدول للشحن والبيانات. واحد من تلاتة هتشتريهم وتضيعهم." },
  { emoji: "🎧", name: "Wired Earphones", nameAr: "سماعات سلك", dept: "Electronics", price: 110, origin: "Imported", aisle: "N2",
    text: "In-ear earphones with a mic. Tangles on its own, unprompted.",
    textAr: "سماعات أذن بميكروفون. بتتشابك من نفسها من غير سبب." },
  { emoji: "🔋", name: "Power Bank 10000mAh", nameAr: "باور بانك ١٠٠٠٠ مللي أمبير", dept: "Electronics", price: 550, origin: "Imported", aisle: "N1",
    text: "Portable battery for two phone charges. Always at 3% when you need it.",
    textAr: "بطارية محمولة تكفي شحنتين موبايل. دايماً ٣٪ لما تحتاجها." },
  { emoji: "💡", name: "LED Bulb 12W x4", nameAr: "لمبات LED ١٢ وات ×٤", dept: "Electronics", price: 140, origin: "Imported", aisle: "N2",
    text: "White LED bulbs for the living room. Saves electricity and ruins arguments about the electricity bill.",
    textAr: "لمبات LED بيضا للصالة. بتوفر كهربا وبتبوظ خناقات الفاتورة." },
  { emoji: "🔊", name: "Bluetooth Speaker", nameAr: "سماعة بلوتوث", dept: "Electronics", price: 450, origin: "Imported", aisle: "N2",
    text: "Small speaker with decent bass. Plays loud enough for a rooftop and not enough for a wedding.",
    textAr: "سماعة صغيرة بباص كويس. بتشتغل عالي كفاية للسطح ومش كفاية للفرح." },
  { emoji: "⏰", name: "Alarm Clock", nameAr: "منبّه", dept: "Electronics", price: 120, origin: "Imported", aisle: "N2",
    text: "Classic loud alarm clock with a snooze button. The snooze button is the most used part.",
    textAr: "منبه كلاسيكي عالي بزرار تأجيل. زرار التأجيل أكتر حاجة بتتستخدم." },
  { emoji: "🍳", name: "Non-stick Pan 26cm", nameAr: "طاسة تيفال ٢٦ سم", dept: "Kitchen & Home", price: 280, origin: "Egypt, Local", aisle: "O1",
    text: "Non-stick frying pan for eggs and fried potatoes. Lasts longer if no one uses a metal spoon.",
    textAr: "طاسة غير لاصقة للبيض والبطاطس. بتعيش أكتر لو محدش استخدم معلقة معدن." },
  { emoji: "🥘", name: "Pressure Cooker 6L", nameAr: "حلة ضغط ٦ لتر", dept: "Kitchen & Home", price: 1100, origin: "Egypt, Local", aisle: "O1",
    text: "Aluminum pressure cooker for beans and meat. The whistle is the cooker's way of saying lunch is close.",
    textAr: "حلة ضغط ألومنيوم للفول واللحمة. الصفارة هي طريقتها تقول إن الغدا قرب." },
  { emoji: "🍴", name: "Cutlery Set 24 pcs", nameAr: "طقم معالق ٢٤ قطعة", dept: "Kitchen & Home", price: 330, origin: "Imported", aisle: "O2",
    text: "Stainless steel forks, spoons and knives. Six of each, until a guest takes a spoon home.",
    textAr: "شوك ومعالق وسكاكين ستانلس. ست من كل نوع لحد ما ضيف ياخد معلقة معاه." },
  { emoji: "🥤", name: "Water Jug 2L", nameAr: "إبريق مياه ٢ لتر", dept: "Kitchen & Home", price: 90, origin: "Egypt, Local", aisle: "O2",
    text: "Plastic jug with a lid for water or juice. Always found empty in the fridge.",
    textAr: "إبريق بلاستيك بغطا للمياه أو العصير. بتلاقيه فاضي دايماً في التلاجة." },
  { emoji: "🛏️", name: "Cotton Bed Sheet Set", nameAr: "طقم ملايات قطن", dept: "Kitchen & Home", price: 650, origin: "Egypt, Mahalla", aisle: "O3",
    text: "Double bed sheet and two pillow cases made with Egyptian cotton. Soft enough to cancel your alarm.",
    textAr: "ملاية سرير مزدوج ووشّين مخدة من القطن المصري. ناعم كفاية يلغي المنبه." },
  { emoji: "🕯️", name: "Scented Candle", nameAr: "شمعة معطرة", dept: "Kitchen & Home", price: 75, origin: "Egypt, Local", aisle: "O3",
    text: "Vanilla candle in a glass jar. Burns for 20 hours and masks one burnt dinner.",
    textAr: "شمعة فانيليا في برطمان زجاج. بتولع ٢٠ ساعة وبتداري عشا محروق واحد." },
  { emoji: "🪟", name: "Blackout Curtain", nameAr: "ستارة سوداء سميكة", dept: "Kitchen & Home", price: 420, origin: "Egypt, Local", aisle: "O3",
    text: "Thick curtain that blocks the sun. Makes noon feel like midnight and exams feel closer.",
    textAr: "ستارة تقيلة بتحجب الشمس. بتخلي الضهر زي نص الليل والامتحانات أقرب." },
  { emoji: "🧱", name: "Building Blocks 500 pcs", nameAr: "مكعبات بناء ٥٠٠ قطعة", dept: "Toys & Games", price: 320, origin: "Imported", aisle: "P1",
    text: "Colorful plastic blocks in a bucket. Stepping on one is a learning experience.",
    textAr: "مكعبات بلاستيك ملونة في جردل. الدوس على واحدة تجربة تعليمية." },
  { emoji: "⚽", name: "Football Size 5", nameAr: "كورة قدم مقاس ٥", dept: "Toys & Games", price: 250, origin: "Egypt, Local", aisle: "P1",
    text: "Rubber football for the street. Gets lost on the roof by Friday.",
    textAr: "كورة كاوتشوك للشارع. بتضيع على السطح يوم الجمعة." },
  { emoji: "🃏", name: "Playing Cards", nameAr: "ورق كوتشينة", dept: "Toys & Games", price: 35, origin: "Egypt, Local", aisle: "P2",
    text: "A standard card deck for trix, tarneeb and blaming others. One card goes missing in week one.",
    textAr: "دسته ورق عادي للتركس والطرنيب ولوم الغير. ورقة بتضيع في أول أسبوع." },
  { emoji: "♟️", name: "Chess Set", nameAr: "طقم شطرنج", dept: "Toys & Games", price: 180, origin: "Imported", aisle: "P2",
    text: "Folding chess board with plastic pieces. Teaches patience, then loses it by move 12.",
    textAr: "رقعة شطرنج قابلة للطي بقطع بلاستيك. بتعلم الصبر وبتضيعه في الحركة ١٢." },
  { emoji: "🧩", name: "Puzzle 500 pcs", nameAr: "بازل ٥٠٠ قطعة", dept: "Toys & Games", price: 140, origin: "Imported", aisle: "P2",
    text: "A landscape jigsaw puzzle. One piece is missing and you will find out at the end.",
    textAr: "بازل منظر طبيعي. قطعة ناقصة وهتعرف في الآخر." },
  { emoji: "🎲", name: "Ludo Board", nameAr: "لعبة لودو", dept: "Toys & Games", price: 90, origin: "Egypt, Local", aisle: "P2",
    text: "The classic family game of dice and betrayal. The red player always wins when the parent plays.",
    textAr: "اللعبة العائلية الكلاسيكية للزهر والخيانة. الأحمر دايماً بيكسب لما الأب بيلعب." },
  { emoji: "🪁", name: "Kite", nameAr: "طيارة ورق", dept: "Toys & Games", price: 45, origin: "Egypt, Local", aisle: "P1",
    text: "Paper kite with a spool of string. Needs wind, a roof and no wires nearby.",
    textAr: "طيارة ورق ومعاها بكرة خيط. محتاجة هوا وسطح ومفيش أسلاك قريبة." },
  { emoji: "📓", name: "Notebook A4 80 sheets", nameAr: "كراسة A4 ٨٠ ورقة", dept: "Stationery & School", price: 35, origin: "Egypt, Local", aisle: "Q1",
    text: "Lined notebook with a cardboard cover. Half full of notes, half full of drawings.",
    textAr: "كراسة بخطوط وغلاف كرتون. نصها ملاحظات ونصها رسومات." },
  { emoji: "✏️", name: "Pencils x12", nameAr: "أقلام رصاص ×١٢", dept: "Stationery & School", price: 30, origin: "Egypt, Local", aisle: "Q1",
    text: "HB pencils with erasers. Gone by Wednesday, in the pockets of strangers.",
    textAr: "أقلام رصاص HB بأستيكة. بتخلص يوم الأربعاء في جيوب الغرب." },
  { emoji: "🖊️", name: "Blue Pens x10", nameAr: "أقلام حبر أزرق ×١٠", dept: "Stationery & School", price: 40, origin: "Egypt, Local", aisle: "Q1",
    text: "Ballpoint pens, blue ink. Stops writing right at the exam question you know.",
    textAr: "أقلام جاف حبر أزرق. بتقف عن الكتابة عند سؤال الامتحان اللي عارفه." },
  { emoji: "🎒", name: "School Backpack", nameAr: "شنطة مدرسة ظهر", dept: "Stationery & School", price: 380, origin: "Egypt, Local", aisle: "Q2",
    text: "Padded backpack with three pockets. Holds ten books and no motivation.",
    textAr: "شنطة ظهر مبطنة بتلات جيوب. بتشيل عشر كتب ومفيش حافز." },
  { emoji: "📏", name: "Geometry Set", nameAr: "علبة هندسة", dept: "Stationery & School", price: 55, origin: "Egypt, Local", aisle: "Q1",
    text: "Ruler, compass, protractor and set squares. The compass is for stabbing the desk, officially for circles.",
    textAr: "مسطرة وفرجار ومنقلة ومثلثات. الفرجار لطعن الديسك، رسمياً للدوائر." },
  { emoji: "📚", name: "Arabic Dictionary", nameAr: "قاموس عربي", dept: "Stationery & School", price: 140, origin: "Egypt, Cairo", aisle: "Q2",
    text: "Pocket Arabic dictionary. Settles arguments that nobody asked about.",
    textAr: "قاموس عربي جيب. بيحسم خناقات محدش سأل عنها." },
  { emoji: "🗂️", name: "Highlighters x4", nameAr: "أقلام هايلايت ×٤", dept: "Stationery & School", price: 45, origin: "Egypt, Local", aisle: "Q1",
    text: "Yellow, pink, green and blue. At the end of the page, the whole page is highlighted.",
    textAr: "أصفر ووردي وأخضر وأزرق. في آخر الصفحة، الصفحة كلها متعلّمة." },
  { emoji: "🍼", name: "Baby Formula 400g", nameAr: "لبن أطفال ٤٠٠ جم", dept: "Baby & Kids", price: 220, origin: "Imported", aisle: "R1",
    text: "Stage 1 infant formula in a tin. Ask the pediatrician, then ask your mother-in-law.",
    textAr: "لبن رضّع مرحلة أولى في علبة. اسأل دكتور الأطفال وبعدين اسأل حماتك." },
  { emoji: "👶", name: "Diapers Size 4 x40", nameAr: "حفاضات مقاس ٤ ×٤٠", dept: "Baby & Kids", price: 380, origin: "Imported", aisle: "R1",
    text: "Soft diapers for 7 to 14 kilos. Never enough, always at the wrong moment.",
    textAr: "حفاضات ناعمة لوزن ٧ لـ١٤ كيلو. مش بتكفي أبداً وبتخلص في الوقت الغلط." },
  { emoji: "🧷", name: "Baby Wipes x72", nameAr: "مناديل مبللة ×٧٢", dept: "Baby & Kids", price: 55, origin: "Egypt, Local", aisle: "R1",
    text: "Unscented wipes for baby, and for everything else in the house. The pack is a family multi-tool.",
    textAr: "مناديل بدون ريحة للطفل ولكل حاجة تانية في البيت. الباكيت عدة العيلة." },
  { emoji: "🧸", name: "Teddy Bear 40cm", nameAr: "دبدوب ٤٠ سم", dept: "Baby & Kids", price: 260, origin: "Imported", aisle: "R2",
    text: "Soft brown teddy bear. Listens to everything and tells no one.",
    textAr: "دبدوب بني ناعم. بيسمع كل حاجة ومش بيحكي لحد." },
  { emoji: "🍼", name: "Baby Bottle 250ml", nameAr: "رضّاعة ٢٥٠ مل", dept: "Baby & Kids", price: 75, origin: "Imported", aisle: "R2",
    text: "BPA free bottle with a slow flow nipple. The lid is the first thing lost.",
    textAr: "رضّاعة بدون BPA بحلمة بطيئة. الغطا أول حاجة بتضيع." },
  { emoji: "🥣", name: "Baby Cereal 250g", nameAr: "حبوب أطفال بالقمح واللبن ٢٥٠ جم", dept: "Baby & Kids", price: 50, origin: "Imported", aisle: "R1",
    text: "Wheat and milk baby cereal. Half goes in the mouth, half on the wall.",
    textAr: "حبوب أطفال بالقمح واللبن. نصها في الفم ونصها على الحيطة." },
  { emoji: "🐕", name: "Dog Food 2kg", nameAr: "أكل كلاب ٢ كجم", dept: "Pets", price: 210, origin: "Imported", aisle: "S1",
    text: "Dry dog food with chicken. The dog pretends it's not hungry until the bag opens.",
    textAr: "أكل كلاب ناشف بالفراخ. الكلب بيمثّل إنه مش جعان لحد ما الكيس يتفتح." },
  { emoji: "🐈", name: "Cat Food 1kg", nameAr: "أكل قطط ١ كجم", dept: "Pets", price: 140, origin: "Imported", aisle: "S1",
    text: "Dry cat food with fish. Rejected once, then approved with a look of disappointment.",
    textAr: "أكل قطط ناشف بالسمك. بيترفض مرة وبعدين بيتوافق عليه بنظرة خيبة أمل." },
  { emoji: "🐾", name: "Cat Litter 5L", nameAr: "رمل قطط ٥ لتر", dept: "Pets", price: 95, origin: "Imported", aisle: "S2",
    text: "Clumping cat litter for the box. The cat judges the brand, not you.",
    textAr: "رمل قطط متكتل للصندوق. القطة بتحاسب على الماركة مش عليك." },
  { emoji: "🦴", name: "Dog Chew Bone", nameAr: "عضمة كلاب للمضغ", dept: "Pets", price: 40, origin: "Imported", aisle: "S2",
    text: "Rawhide bone for chewing. Lasts 5 minutes and one sofa.",
    textAr: "عضمة جلد خام للعض. بتعيش ٥ دقايق وكنبة واحدة." },
  { emoji: "🐦", name: "Bird Seed Mix 500g", nameAr: "خلطة بذور طيور ٥٠٠ جم", dept: "Pets", price: 45, origin: "Egypt, Local", aisle: "S2",
    text: "Seed mix for small birds. The birds eat the best seeds and leave the rest.",
    textAr: "خلطة بذور للعصافير الصغيرة. العصافير بتاكل أحلى بذور وبتسيب الباقي." },
  { emoji: "🐟", name: "Fish Tank Food 100g", nameAr: "أكل أسماك زينة ١٠٠ جم", dept: "Pets", price: 30, origin: "Imported", aisle: "S2",
    text: "Flake food for small aquarium fish. Three pinches a day, and the fish still acts starving.",
    textAr: "رقائق أكل لأسماك الأكواريوم الصغيرة. ٣ رشّات في اليوم والسمكة لسه بتمثّل الجوع." },
  { emoji: "🚲", name: "Bicycle Bell", nameAr: "جرس عجلة", dept: "Sports & Outdoors", price: 45, origin: "Imported", aisle: "T1",
    text: "Metal bell for any bike. Does nothing against Cairo traffic.",
    textAr: "جرس معدن لأي عجلة. مبيعملش حاجة قدام زحمة القاهرة." },
  { emoji: "🏀", name: "Basketball Size 7", nameAr: "كورة سلة مقاس ٧", dept: "Sports & Outdoors", price: 420, origin: "Imported", aisle: "T1",
    text: "Rubber basketball for outdoor courts. Tends to find the neighbor's balcony.",
    textAr: "كورة سلة كاوتشوك للملاعب المفتوحة. بتلاقي بلكونة الجار." },
  { emoji: "🏓", name: "Table Tennis Set", nameAr: "طقم تنس طاولة", dept: "Sports & Outdoors", price: 190, origin: "Imported", aisle: "T2",
    text: "Two paddles and three balls. One ball is lost within the hour.",
    textAr: "مضربين وتلات كور. كورة بتضيع في أول ساعة." },
  { emoji: "🧘", name: "Yoga Mat", nameAr: "سجادة يوجا", dept: "Sports & Outdoors", price: 230, origin: "Imported", aisle: "T2",
    text: "Foam mat for stretching. Used for stretching twice, and as a bed after.",
    textAr: "سجادة فوم للتمدد. اتستخدمت للتمدد مرتين وبعد كده كسرير." },
  { emoji: "🏊", name: "Swimming Goggles", nameAr: "نظارة سباحة", dept: "Sports & Outdoors", price: 90, origin: "Imported", aisle: "T2",
    text: "Anti-fog goggles with a strap. For the Mediterranean and for the shower alike.",
    textAr: "نظارة سباحة مضادة للبخار بحزام. للبحر المتوسط وللدش." },
  { emoji: "⛺", name: "Camping Tent 2 person", nameAr: "خيمة تخييم لشخصين", dept: "Sports & Outdoors", price: 900, origin: "Imported", aisle: "T3",
    text: "Light tent for the Sinai desert. Takes 20 minutes to build and two hours to argue about it.",
    textAr: "خيمة خفيفة لصحرا سينا. بتتنصب في ٢٠ دقيقة وبتتناقش ساعتين." },
  { emoji: "👕", name: "Cotton T-shirt", nameAr: "تيشيرت قطن", dept: "Clothing", price: 180, origin: "Egypt, Mahalla", aisle: "U1",
    text: "Plain cotton tee in basic colors. Fits every day and shrinks after one wash.",
    textAr: "تيشيرت قطن سادة بألوان أساسية. بيلبس كل يوم وبيصغر بعد غسلة." },
  { emoji: "👖", name: "Jeans", nameAr: "بنطلون جينز", dept: "Clothing", price: 550, origin: "Egypt, Local", aisle: "U1",
    text: "Blue jeans, straight fit. Fits until the second Eid.",
    textAr: "جينز أزرق قصّة مستقيمة. بيقيس لحد العيد التاني." },
  { emoji: "🧦", name: "Socks x6", nameAr: "شرابات ×٦", dept: "Clothing", price: 90, origin: "Egypt, Mahalla", aisle: "U2",
    text: "Cotton socks, mixed colors. Six go in, three come out of the washing machine.",
    textAr: "شرابات قطن ألوان مشكلة. بتدخل ست وبتطلع تلاتة من الغسالة." },
  { emoji: "🧥", name: "Winter Jacket", nameAr: "جاكيت شتوي", dept: "Clothing", price: 850, origin: "Egypt, Local", aisle: "U1",
    text: "Padded jacket for Cairo's 12 cold days. Worn once and loved by the whole building.",
    textAr: "جاكيت مبطن لأيام القاهرة الباردة الاتناشر. بيتلبس مرة وبيتحب من العمارة كلها." },
  { emoji: "👘", name: "Galabeya (Cotton)", nameAr: "جلابية قطن", dept: "Clothing", price: 400, origin: "Egypt, Local", aisle: "U2",
    text: "Plain cotton galabeya for home and Friday prayers. The most comfortable item in this mall, by far.",
    textAr: "جلابية قطن سادة للبيت والجمعة. أريح حاجة في المول بفارق كبير." },
  { emoji: "🧣", name: "Winter Scarf", nameAr: "كوفية شتوي", dept: "Clothing", price: 120, origin: "Egypt, Local", aisle: "U2",
    text: "Wool scarf from a Cairo workshop. Mothers insist that you wear it.",
    textAr: "كوفية صوف من ورشة قاهرية. الأمهات بيصرّوا إنك تلبسها." },
  { emoji: "🥿", name: "Slippers", nameAr: "شبشب", dept: "Clothing", price: 65, origin: "Egypt, Local", aisle: "U2",
    text: "Plastic slippers for the house and the mosque door. Never come in pairs after one week.",
    textAr: "شبشب بلاستيك للبيت وباب الجامع. مش بيفضل زوج بعد أسبوع." },
];

const originWords = {
  "Egypt": "مصر", "Fayoum": "الفيوم", "Beheira": "البحيرة", "Giza": "الجيزة", "Minya": "المنيا",
  "Menoufia": "المنوفية", "Qalyubia": "القليوبية", "Sharqia": "الشرقية", "Beni Suef": "بني سويف",
  "Ismailia": "الإسماعيلية", "Nubaria": "النوبارية", "Siwa": "سيوة", "Matrouh": "مطروح",
  "Alexandria": "الإسكندرية", "Port Said": "بورسعيد", "Kafr El Sheikh": "كفر الشيخ", "Cairo": "القاهرة",
  "Upper Egypt": "الصعيد", "Aswan": "أسوان", "Mahalla": "المحلة", "Domiati": "دمياط",
  "Local farm": "مزرعة محلية", "Local": "محلي", "Imported": "مستورد", "Lebanon": "لبنان"
};

const freshness = [
  ["Very fresh", "طازة جداً"],
  ["Fresh-ish", "طازة تقريباً"],
  ["Ask Hany", "اسأل هاني"],
  ["Fresh from the future", "طازة من المستقبل"]
];

const ui = {
  ar: {
    shop: "المتجر", departments: "الأقسام", deals: "العروض", info: "معلومات",
    tag: "طازة النهارده. غالباً.",
    title: "ماركت أزور الطازة",
    heroText: "خضار ولحمة ومخبوزات وحلويات وركن مصري كامل وحاجات كتير. عيلة بتدير المكان من الثلاثاء اللي فات.",
    start: "ابدأ التسوق",
    ticker: "📢 الطماطم عليها خصم، وهي فاكهة كمان، ومش آسفين • ممر ٧ بقى ممر ٣ • من فضلك بطّل تدوس على العيش •",
    search: "دوّر على منتج...", all: "كل الأقسام",
    sortDefault: "الترتيب الأصلي", sortLow: "الأرخص أولاً", sortHigh: "الأغلى أولاً",
    dealsTitle: "عروض النهارده",
    d1: "اشتري ٢ جزر، خد ١ جزرة", d2: "نكتة فراخ ببلاش مع كل كيلو", d3: "عيش طازة لدرجة إنه لسه سخن من المستقبل", d4: "لبن نجح في امتحانه",
    d5: "اشتري ٣ مصاصات، خد شحنة سكر ببلاش", d6: "علبة كشري، دلوقتي ببصل زيادة وبدون استرجاع",
    d1h: "خضار", d2h: "لحوم", d3h: "مخبوزات", d4h: "ألبان", d5h: "حلويات", d6h: "ركن مصري",
    infoTitle: "معلومات الزيارة",
    hours: "المواعيد", hoursT: "بنفتح الساعة ٨ الصبح لحد ما البصل يخليك تمشي.",
    parking: "الركنة", parkingT: "ببلاش أول ٥ ثواني.",
    delivery: "التوصيل", deliveryT: "بنوصّل. في الآخر.",
    contact: "تواصل", contactT: "من فضلك كلّم خيارة بدل كده.",
    footer: "أزور مول متجر وهمي معمول للمتعة. مفيش حاجة هنا حقيقية أو للبيع.",
    purple: "💜 متضغطش على الزرار ده", normal: "🥦 تمام، رجّعه عادي",
    items: "منتج", cart: "🛒", cartItems: "منتجات", clear: "فضّي", checkout: "الدفع",
    aisle: "ممر", origin: "المصدر", fresh: "الطزاجة", rating: "التقييم", add: "أضف",
    nothing: "مفيش حاجة. يمكن اتاكلت.",
    emptyCart: "العربية فاضية. زي التلاجة بتاعتك غالباً.",
    placed: "تم الطلب! مفيش حاجة هتوصل. معانا الإحساس بس. الإجمالي: ",
    all2: "الكل",
    aboutTitle: "عن أزور مول",
    about1: "أزور مول فتح أبوابه الثلاثاء اللي فات وبيلخبط المتسوقين من ساعتها. بدأنا بطماطمة واحدة وحلم، والنهارده بنفتخر إن عندنا ٢٠٠ منتج، أغلبهم كلمات حقيقية.",
    about2: "مهمتنا بسيطة: نبيعلك أكل، ونقولك نكت، ونخلّي ممر ٧ يقعد في المكان اللي يعجبه كل يوم. موظفينا لطاف، وأسعارنا من الخيال، والخيار بتاعنا بيدي نصايح محترمة.",
    about3: "كل منتج متقطف بإيد هاني. محدش يعرف هاني ده مين، بس الجودة بتتكلم عن نفسها.",
    deptsSub: "٢١ قسم، ومفيش أي طريقة للخروج.",
    shopSub: "كل اللي محتاجه، زيادة ١٨٠ حاجة مش محتاجها خالص.",
    dealsSub: "أسعار واطية لدرجة إنها شائعات.",
    d7: "مكعبات تلج بأسعار متجمدة، وده منطقي", d8: "كل شاحن بيشتغل مع موبايل واحد بس، ومش بتاعك أكيد",
    d7h: "مجمدات", d8h: "إلكترونيات",
    infoSub: "كل اللي لازم تعرفه قبل ما تغيّر رأيك.",
    returns: "الاسترجاع", returnsT: "فلوسك كاملة لو تقدر تثبت إن الطماطمة هي اللي بدأت.",
    loyalty: "كارت الولاء", loyaltyT: "اجمع ١٠ نقط وبدّلهم بمجاملة من الكاشير.",
    wifi: "الواي فاي", wifiT: "الباسورد مكتوب على بطيخة في ممر ٢. حظ سعيد.",
    footer2: "شكراً إنك بتتسوق معانا من الثلاثاء اللي فات. تعالى بكرة، الطماطم وحشتك.",
    langBtn: "English"
  },
  en: {
    aisle: "Aisle", origin: "Origin", fresh: "Freshness", rating: "Rating", add: "Add",
    items: "items", cart: "🛒", cartItems: "items", all: "All departments", all2: "All",
    purple: "💜 Do not press this button", normal: "🥦 Okay, make it normal again",
    langBtn: "العربية",
    nothing: "Nothing found. Maybe it was eaten.",
    emptyCart: "Your cart is empty. So is your fridge, probably.",
    placed: "Order placed! Nothing will arrive. We only have the vibes. Total: "
  }
};

const searchBox = document.getElementById("search");
const deptFilter = document.getElementById("department");
const sortBox = document.getElementById("sort");
const productGrid = document.getElementById("products");
const deptGrid = document.getElementById("departments");
const countLabel = document.getElementById("count");
const cartLabel = document.getElementById("cart-total");
const checkoutBtn = document.getElementById("checkout");
const clearBtn = document.getElementById("clear");
const catChips = document.getElementById("catchips");
const catbar = document.querySelector(".catbar");
const cartChip = document.getElementById("cartchip");
const purpleBtn = document.getElementById("purple-btn");
const langBtn = document.getElementById("lang-btn");

let cart = [];
let lang = localStorage.getItem("azuremall-lang") === "ar" ? "ar" : "en";

function t(key) {
  return (ui[lang] && ui[lang][key]) || ui.en[key];
}

function num(n) {
  return lang === "ar" ? n.toLocaleString("ar-EG") : String(n);
}

function money(n) {
  const v = Number.isInteger(n) ? n : n.toFixed(2);
  return lang === "ar" ? num(Number(v)) + " جنيه" : "EGP " + v;
}

function pname(p) { return lang === "ar" ? p.nameAr : p.name; }
function ptext(p) { return lang === "ar" ? p.textAr : p.text; }
function dname(d) { return lang === "ar" ? d.ar : d.name; }
function deptOf(p) { return departments.find((d) => d.name === p.dept); }

function originText(o) {
  if (lang !== "ar") return o;
  return o.split(", ").map((w) => originWords[w] || w).join("، ");
}

function stars(i) {
  const full = 3 + (i % 3);
  return "★".repeat(full) + "☆".repeat(5 - full);
}

function productCard(p, i) {
  const f = freshness[i % 4][lang === "ar" ? 1 : 0];
  return `
    <div class="card">
      <div class="emoji">${p.emoji}</div>
      <h3>${pname(p)}</h3>
      <span class="badge">${dname(deptOf(p))}</span>
      <span class="badge">${t("aisle")} ${p.aisle}</span>
      <p>${ptext(p)}</p>
      <p class="small">
        ${t("origin")}: ${originText(p.origin)}<br>
        ${t("fresh")}: ${f}<br>
        ${t("rating")}: ${stars(i)}
      </p>
      <p class="price">${money(p.price)} <button class="add" data-index="${i}">${t("add")}</button></p>
    </div>`;
}

function showProducts() {
  const text = searchBox.value.toLowerCase();
  const dept = deptFilter.value;

  let list = products
    .map((p, i) => ({ p, i }))
    .filter(({ p }) => !dept || p.dept === dept)
    .filter(({ p }) => (p.name + " " + p.nameAr + " " + p.text + " " + p.textAr).toLowerCase().includes(text));

  if (sortBox.value === "price") {
    list.sort((a, b) => a.p.price - b.p.price);
  } else if (sortBox.value === "priceDesc") {
    list.sort((a, b) => b.p.price - a.p.price);
  }

  productGrid.innerHTML = list.length
    ? list.map(({ p, i }) => productCard(p, i)).join("")
    : "<p>" + t("nothing") + "</p>";
  markCat();
  countLabel.textContent = num(list.length) + " " + t("items");
}

function cartTotal() {
  return cart.reduce((sum, i) => sum + products[i].price, 0);
}

function showCart() {
  cartChip.textContent = t("cart") + " " + num(cart.length);
  cartLabel.textContent = t("cart") + " " + num(cart.length) + " " + t("cartItems") + ", " + money(cartTotal());
}

function checkout() {
  if (cart.length === 0) {
    alert(t("emptyCart"));
    return;
  }
  alert(t("placed") + money(cartTotal()));
  cart = [];
  showCart();
}

function togglePurple() {
  document.body.classList.toggle("purple");
  showPurpleLabel();
}

function showPurpleLabel() {
  const purple = document.body.classList.contains("purple");
  purpleBtn.textContent = purple ? t("normal") : t("purple");
}

function showDepartments() {
  deptGrid.innerHTML = departments
    .map((d) => `<div class="card dept" data-dept="${d.name}"><div class="emoji">${d.emoji}</div><h3>${dname(d)}</h3></div>`)
    .join("");
  const current = deptFilter.value;
  deptFilter.innerHTML = "";
  deptFilter.add(new Option(t("all"), ""));
  departments.forEach((d) => deptFilter.add(new Option(dname(d), d.name)));
  deptFilter.value = current;
}

function showCatbar() {
  catChips.innerHTML = departments
    .map((d) => `<button class="chip" data-dept="${d.name}">${d.emoji} ${dname(d)}</button>`)
    .join("");
  markCat();
}

function markCat() {
  catbar.querySelectorAll("[data-dept]").forEach((b) => {
    b.classList.toggle("on", b.dataset.dept === deptFilter.value);
  });
}

function applyLanguage() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.body.classList.toggle("ar", lang === "ar");
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (!el.dataset.en) el.dataset.en = el.innerHTML;
    el.innerHTML = lang === "ar" && ui.ar[key] ? ui.ar[key] : el.dataset.en;
  });
  searchBox.placeholder = lang === "ar" ? ui.ar.search : "Search products...";
  sortBox.options[0].text = lang === "ar" ? ui.ar.sortDefault : "Default order";
  sortBox.options[1].text = lang === "ar" ? ui.ar.sortLow : "Cheapest first";
  sortBox.options[2].text = lang === "ar" ? ui.ar.sortHigh : "Most expensive first";
  document.title = lang === "ar" ? "أزور مول - ماركت طازة" : "AzureMall - Fresh Market";
  langBtn.textContent = t("langBtn");
  showDepartments();
  showCatbar();
  showPurpleLabel();
  showProducts();
  showCart();
}

searchBox.addEventListener("input", showProducts);
deptFilter.addEventListener("change", showProducts);
sortBox.addEventListener("change", showProducts);
productGrid.addEventListener("click", (e) => {
  if (e.target.classList.contains("add")) {
    cart.push(Number(e.target.dataset.index));
    showCart();
  }
});
deptGrid.addEventListener("click", (e) => {
  const card = e.target.closest(".dept");
  if (!card) return;
  deptFilter.value = card.dataset.dept;
  showProducts();
  document.getElementById("shop").scrollIntoView({ behavior: "smooth" });
});
catbar.addEventListener("click", (e) => {
  const chip = e.target.closest(".chip");
  if (!chip) return;
  if (chip.id === "cartchip") {
    document.querySelector(".cartbar").scrollIntoView({ behavior: "smooth", block: "center" });
    return;
  }
  deptFilter.value = chip.dataset.dept;
  searchBox.value = "";
  showProducts();
  document.getElementById("shop").scrollIntoView({ behavior: "smooth" });
});
checkoutBtn.addEventListener("click", checkout);
clearBtn.addEventListener("click", () => { cart = []; showCart(); });
purpleBtn.addEventListener("click", togglePurple);
langBtn.addEventListener("click", () => {
  lang = lang === "ar" ? "en" : "ar";
  localStorage.setItem("azuremall-lang", lang);
  applyLanguage();
});

applyLanguage();
