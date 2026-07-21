/* =========================================
   APARTMANI ROBI & KRISTINA
   FINAL LANGUAGE SYSTEM
========================================= */


const PDF_PATHS = {

    hr: {
        guide: "pdf/hr/guide.pdf",
        rules: "pdf/hr/rules.pdf",
        terrace: "pdf/hr/terrace.pdf"
    },

    en: {
        guide: "pdf/eng/guide.pdf",
        rules: "pdf/eng/rules.pdf",
        terrace: "pdf/eng/terrace.pdf"
    },

    hu: {
        guide: "pdf/hu/guide.pdf",
        rules: "pdf/hu/rules.pdf",
        terrace: "pdf/hu/terrace.pdf"
    }

};





const translations = {


hr: {

pageTitle:
"Apartmani Robi & Kristina ⭐⭐⭐",

brandName:
"Apartmani Robi & Kristina ⭐⭐⭐",

location:
"Donji Karin · Hrvatska",

chooseLanguage:
"Odaberite jezik",


navWelcome:
"Dobrodošli",

navGuide:
"Vodič",

navPlace:
"Naš kraj",

navFamily:
"Obitelj",

navStory:
"Naša priča",

navContact:
"Kontakt",


welcomeTitle:
"Dobrodošli u Apartmane Robi & Kristina",

welcomeText:
"Vaš mali kutak mira uz more u prekrasnom Donjem Karinu.",

welcomeDescription:
"Uživajte u odmoru, prirodi, suncu i trenucima koji ostaju u najljepšem sjećanju.",

heroButton:
"Saznajte više",



guideSmallTitle:
"INFORMACIJE ZA GOSTE",

guideTitle:
"Digitalni vodič za goste",

guideIntro:
"Sve važne informacije za ugodan i bezbrižan boravak.",

guestGuidePdf:
"Vodič za goste",

guestGuideText:
"Sve informacije koje trebate tijekom vašeg boravka.",

houseRulesPdf:
"Kućni red",

houseRulesPdfText:
"Pravila za ugodan boravak svih gostiju.",

terracePdf:
"Pravila terase",

terracePdfText:
"Informacije za korištenje terase.",

openPdf:
"Otvori PDF",


wifiSmallTitle:
"INTERNET",

wifiTitle:
"Wi-Fi informacije",

wifiText:
"Internet je dostupan našim gostima tijekom cijelog boravka.",

wifiNetwork:
"Naziv mreže",

wifiPassword:
"Lozinka",

copy:
"📋 Kopiraj lozinku",



placeSmallTitle:
"ISTRAŽITE OKOLICU",

placeTitle:
"Otkrijte ljepote Donjeg Karina",

placeIntro:
"Mjesto gdje se susreću more, priroda, mir i posebna energija našeg kraja.",

karinTitle:
"Karinsko more",

karinText:
"Karinsko more je posebno malo i mirno more poznato po toploj i plitkoj vodi idealnoj za obitelji i opuštanje.",

blatoTitle:
"Uvala Blato",

blatoText:
"U prekrasnoj uvali Blato nalazi se prirodno ljekovito blato poznato po svojim svojstvima.",

donjiTitle:
"Donji Karin",

donjiText:
"Mirno dalmatinsko mjesto idealno za odmor, šetnje, more i bijeg od svakodnevne užurbanosti.",

placeMessage:
"Dođite uživati u miru, prirodi i ljepoti mjesta koje naši gosti često nazivaju svojim malim komadićem raja.",


beachSmallTitle:
"HRANA I ODMOR",

beachTitle:
"Beach Bar Karin",

beachIntro:
"Uživajte u ukusnoj hrani i jednostavno naručite dostavu tijekom vašeg odmora.",

deliveryTitle:
"Dostava hrane",

deliveryText:
"Dostava hrane za naše goste na području Karina.",

phoneLabel:
"Broj za dostavu",

hoursLabel:
"Radno vrijeme",

areaLabel:
"Područje dostave",

areaText:
"Dostava na području Karina",

callButton:
"📞 Nazovi za dostavu",





contactSmallTitle:
"KONTAKT",

contactTitle:
"Tu smo za vas",

contactIntro:
"Ako vam je potrebna pomoć, informacija ili preporuka, slobodno nam se javite.",


kristinaName:
"Kristina",

kristinaContact:
"Osoba koja pronalazi rješenja i pazi na svaki detalj kako bi se naši gosti osjećali ugodno.",


gabrijelaName:
"Gabrijela",

gabrijelaContact:
"Brine da sve bude spremno prije vašeg dolaska i da vas dočeka uredan i ugodan apartman.",


karlaName:
"Karla",

karlaContact:
"Dočekuje naše goste i brine da se tijekom boravka osjećate kao kod kuće.",


call:
"📞 Pozovi",





familySmallTitle:
"NAŠI LJUDI",

familyTitle:
"Naša obitelj",

familyIntro:
"Svaki član naše obitelji svojim trudom, pažnjom i ljubavlju doprinosi tome da se naši gosti osjećaju posebno.",


kristinaRole:
"Pronalazi rješenja i pazi na detalje",

kristinaText:
"Kristina je osoba koja uvijek pronađe rješenje. Svojim idejama, pažnjom i osjećajem za detalje brine da svaki dio naših apartmana bude na svom mjestu.",



robertName:
"Robert",

robertRole:
"Ideje pretvara u stvarnost",

robertText:
"Robert provodi rješenja i uvijek je spreman nešto popraviti, poboljšati i svojim radom pretvoriti ideje u stvarnost.",



gabrijelaRole:
"Brine da sve bude spremno prije dolaska gostiju",

gabrijelaText:
"Gabrijela se trudi da sve bude organizirano i spremno prije nego što naši gosti stignu.",



anaName:
"Ana-Marija",

anaRole:
"Brine o urednosti i čistoći apartmana",

anaText:
"Ana-Marija svojim trudom i pažnjom osigurava da apartmani budu čisti, uredni i spremni za vaš bezbrižan odmor.",



karlaRole:
"Vaš prvi osmijeh i briga tijekom boravka",

karlaText:
"Karla dočekuje naše goste, pomaže im tijekom boravka i trudi se da se osjećate dobrodošlo.",



familyEnd:
"Svaki apartman nosi dio naše obitelji. Netko pronađe ideju, netko je ostvari, netko brine o čistoći, netko o organizaciji, a netko o ljudima.",



storySmallTitle:
"NAŠA PRIČA",

storyTitle:
"Naša priča",


story1:
"Mi smo mala, vrijedna obitelj iz Benkovca koja voli ljude, more, sunce i jednostavne trenutke koji život čine ljepšim.",


story2:
"Naša priča s apartmanima započela je iz želje da stvorimo mjesto gdje će se svaki gost osjećati ugodno, opušteno i dobrodošlo.",


story3:
"Sve što danas vidite nastalo je vlastitim trudom, radom i ljubavlju prema ovom prekrasnom kraju.",


story4:
"Apartmani Robi & Kristina nisu samo mjesto za odmor. Oni su dio našeg života i naših uspomena.",


story5:
"Od 2017. godine zajedno s vama gradimo ovu posebnu priču.",


story6:
"Svaka nova sezona prilika je da nešto poboljšamo i vaš boravak učinimo još ljepšim.",


story7:
"Naša najveća nagrada je kada nam se gosti vraćaju i preporučuju nas drugima.",


story8:
"Hvala vam što ste izabrali upravo nas i postali dio naše priče.",


storyEnd:
"S ljubavlju i zahvalnošću, ❤️ Obitelj Robi & Kristina",


emergencySmallTitle:
"VAŽNI BROJEVI",

emergency:
"Hitni brojevi",

emergencyText:
"Najvažniji brojevi za hitne situacije tijekom vašeg boravka.",

police:
"Policija",

firefighters:
"Vatrogasci",

ambulance:
"Hitna pomoć",

emergencyCases:
"Hitni slučajevi",




footerNavigation:
"NAVIGACIJA",

footerContact:
"KONTAKT",

footerApartments:
"Apartmani Robi & Kristina",

footerPlace:
"Vaš mali kutak mira uz more.",

footerWelcome:
"Radujemo se vašem dolasku.",

footerLast:
"Svaki gost je dio naše priče.",

thanks:
"Hvala vam što ste dio naše priče ❤️",



},







en:{



pageTitle:
"Robi & Kristina Apartments ⭐⭐⭐",


brandName:
"Robi & Kristina Apartments ⭐⭐⭐",


location:
"Donji Karin · Croatia",


chooseLanguage:
"Choose language",



navWelcome:
"Welcome",


navGuide:
"Guide",


navPlace:
"Our area",


navFamily:
"Our family",


navStory:
"Our story",


navContact:
"Contact",





welcomeTitle:
"Welcome to Robi & Kristina Apartments",


welcomeText:
"Your peaceful little corner by the sea in beautiful Donji Karin.",


welcomeDescription:
"Enjoy your holiday, nature, sunshine and moments that remain in your best memories.",


heroButton:
"Learn more",





guideSmallTitle:
"GUEST INFORMATION",


guideTitle:
"Digital guest guide",


guideIntro:
"All important information for a pleasant and carefree stay.",


guestGuidePdf:
"Guest guide",


guestGuideText:
"All information you need during your stay.",


houseRulesPdf:
"House rules",


houseRulesPdfText:
"Rules for a pleasant stay for all guests.",


terracePdf:
"Terrace rules",


terracePdfText:
"Information about using the terrace.",


openPdf:
"Open PDF",





wifiSmallTitle:
"INTERNET",


wifiTitle:
"Wi-Fi information",


wifiText:
"Internet is available to our guests during their entire stay.",


wifiNetwork:
"Network name",


wifiPassword:
"Password",


copy:
"📋 Copy password",





placeSmallTitle:
"EXPLORE THE AREA",


placeTitle:
"Discover the beauty of Donji Karin",


placeIntro:
"A place where the sea, nature, peace and the special energy of our region meet.",


karinTitle:
"The Karin Sea",


karinText:
"The Karin Sea is a special small and peaceful sea known for its warm and shallow water, ideal for families and relaxation.",


blatoTitle:
"Blato Bay",


blatoText:
"In beautiful Blato Bay there is natural healing mud known for its natural properties.",


donjiTitle:
"Donji Karin",


donjiText:
"A peaceful Dalmatian place ideal for holidays, walks, the sea and escaping everyday stress.",


placeMessage:
"Come and enjoy the peace, nature and beauty of a place that our guests often call their little piece of paradise.",
beachSmallTitle:
"FOOD AND RELAXATION",


beachTitle:
"Beach Bar Karin",


beachIntro:
"Enjoy delicious food and simply order delivery during your holiday.",


deliveryTitle:
"Food delivery",


deliveryText:
"Food delivery for our guests in the Karin area.",


phoneLabel:
"Delivery phone",


hoursLabel:
"Opening hours",


areaLabel:
"Delivery area",


areaText:
"Delivery in the Karin area",


callButton:
"📞 Call for delivery",






contactSmallTitle:
"CONTACT",


contactTitle:
"We are here for you",


contactIntro:
"If you need help, information or a recommendation, feel free to contact us.",



kristinaName:
"Kristina",


kristinaContact:
"The person who finds solutions and pays attention to every detail so our guests feel comfortable.",



gabrijelaName:
"Gabrijela",


gabrijelaContact:
"Makes sure everything is ready before your arrival and that you are welcomed by a clean and pleasant apartment.",



karlaName:
"Karla",


karlaContact:
"Welcomes our guests and makes sure you feel at home during your stay.",



call:
"📞 Call",






familySmallTitle:
"OUR PEOPLE",


familyTitle:
"Our family",


familyIntro:
"Every member of our family contributes with effort, care and love to make our guests feel special.",



kristinaRole:
"Finds solutions and pays attention to details",


kristinaText:
"Kristina is the person who always finds a solution. With her ideas, care and attention to detail, she makes sure every part of our apartments is in its place.",




robertName:
"Robert",


robertRole:
"Turns ideas into reality",


robertText:
"Robert creates solutions and is always ready to repair, improve and turn ideas into reality through his work.",




gabrijelaRole:
"Makes sure everything is ready before guests arrive",


gabrijelaText:
"Gabrijela makes sure everything is organized and ready before our guests arrive.",




anaName:
"Ana-Marija",


anaRole:
"Takes care of apartment cleanliness and order",


anaText:
"Ana-Marija ensures through her effort and care that the apartments are clean, tidy and ready for your carefree holiday.",




karlaRole:
"Your first smile and care during your stay",


karlaText:
"Karla welcomes our guests, helps them during their stay and makes sure you feel welcome.",




familyEnd:
"Every apartment carries a part of our family. Someone finds the idea, someone makes it happen, someone takes care of cleanliness, organization and people.",storySmallTitle:
"OUR STORY",


storyTitle:
"Our story",


story1:
"We are a small, hardworking family from Benkovac who loves people, the sea, sunshine and simple moments that make life more beautiful.",


story2:
"Our apartment story started from the desire to create a place where every guest feels comfortable, relaxed and welcome.",


story3:
"Everything you see today was created with our own effort, work and love for this beautiful region.",


story4:
"Robi & Kristina Apartments are not only a place to stay. They are part of our life and our memories.",


story5:
"Since 2017, together with our guests, we have been building this special story.",


story6:
"Every new season is an opportunity for us to improve and make your stay even more beautiful.",


story7:
"Our greatest reward is when guests return and recommend us to others.",


story8:
"Thank you for choosing us and becoming part of our story.",


storyEnd:
"With love and gratitude, ❤️ Robi & Kristina Family",






emergencySmallTitle:
"IMPORTANT NUMBERS",


emergency:
"Emergency numbers",


emergencyText:
"The most important numbers for emergency situations during your stay.",


police:
"Police",


firefighters:
"Firefighters",


ambulance:
"Emergency medical service",


emergencyCases:
"Emergency cases",






footerNavigation:
"NAVIGATION",


footerContact:
"CONTACT",


footerApartments:
"Robi & Kristina Apartments",


footerPlace:
"Your peaceful little corner by the sea.",


footerWelcome:
"We look forward to welcoming you.",


footerLast:
"Every guest is part of our story.",


thanks:
"Thank you for being part of our story ❤️"
},

hu:{pageTitle:
"Robi & Kristina Apartmanok ⭐⭐⭐",


brandName:
"Robi & Kristina Apartmanok ⭐⭐⭐",


location:
"Donji Karin · Horvátország",


chooseLanguage:
"Válasszon nyelvet",



navWelcome:
"Üdvözöljük",


navGuide:
"Kalauz",


navPlace:
"Környékünk",


navFamily:
"Családunk",


navStory:
"Történetünk",


navContact:
"Kapcsolat",






welcomeTitle:
"Üdvözöljük a Robi & Kristina Apartmanokban",


welcomeText:
"Az Ön nyugodt kis tengerparti pihenőhelye a gyönyörű Donji Karinban.",


welcomeDescription:
"Élvezze a pihenést, a természetet, a napsütést és az emlékeket, amelyek örökre megmaradnak.",


heroButton:
"További információ",






guideSmallTitle:
"VENDÉGINFORMÁCIÓK",


guideTitle:
"Digitális vendégkalauz",


guideIntro:
"Minden fontos információ a kényelmes és gondtalan tartózkodáshoz.",


guestGuidePdf:
"Vendégkalauz",


guestGuideText:
"Minden információ, amire szüksége lehet tartózkodása alatt.",


houseRulesPdf:
"Házirend",


houseRulesPdfText:
"A kellemes tartózkodás szabályai minden vendég számára.",


terracePdf:
"Terasz szabályok",


terracePdfText:
"Információk a terasz használatához.",


openPdf:
"PDF megnyitása",






wifiSmallTitle:
"INTERNET",


wifiTitle:
"Wi-Fi információk",


wifiText:
"Az internet vendégeink rendelkezésére áll teljes tartózkodásuk alatt.",


wifiNetwork:
"Hálózat neve",


wifiPassword:
"Jelszó",


copy:
"📋 Jelszó másolása",






placeSmallTitle:
"FEDEZZE FEL A KÖRNYÉKET",


placeTitle:
"Fedezze fel Donji Karin szépségeit",


placeIntro:
"Ahol a tenger, a természet, a nyugalom és vidékünk különleges energiája találkozik.",


karinTitle:
"Karini-tenger",


karinText:
"A Karini-tenger egy különleges, nyugodt kis tenger, amely meleg és sekély vizéről ismert, ideális családoknak és pihenéshez.",


blatoTitle:
"Blato-öböl",


blatoText:
"A gyönyörű Blato-öbölben természetes gyógyiszap található, amely ismert természetes tulajdonságairól.",


donjiTitle:
"Donji Karin",


donjiText:
"Nyugodt dalmát település ideális pihenéshez, sétákhoz, tengerhez és a mindennapi rohanás elől való meneküléshez.",


placeMessage:
"Jöjjön és élvezze a nyugalmat, a természetet és azt a helyet, amelyet vendégeink gyakran kis paradicsomnak neveznek.",

beachSmallTitle:
"ÉTEL ÉS PIHENÉS",


beachTitle:
"Beach Bar Karin",


beachIntro:
"Élvezze a finom ételeket, és egyszerűen rendeljen házhoz szállítást nyaralása alatt.",


deliveryTitle:
"Étel házhoz szállítás",


deliveryText:
"Ételkiszállítás vendégeink számára Karin területén.",


phoneLabel:
"Szállítási telefonszám",


hoursLabel:
"Nyitvatartás",


areaLabel:
"Szállítási terület",


areaText:
"Karin területén",


callButton:
"📞 Hívás rendeléshez",







contactSmallTitle:
"KAPCSOLAT",


contactTitle:
"Itt vagyunk Önnek",


contactIntro:
"Ha segítségre, információra vagy ajánlásra van szüksége, forduljon hozzánk bizalommal.",



kristinaName:
"Kristina",


kristinaContact:
"Ő az, aki megoldásokat talál és minden részletre figyel, hogy vendégeink jól érezzék magukat.",



gabrijelaName:
"Gabrijela",


gabrijelaContact:
"Gondoskodik arról, hogy minden készen álljon érkezése előtt, és tiszta, kellemes apartman várja Önt.",



karlaName:
"Karla",


karlaContact:
"Fogadja vendégeinket és gondoskodik arról, hogy otthon érezze magát tartózkodása alatt.",



call:
"📞 Hívás",







familySmallTitle:
"AZ EMBEREINK",


familyTitle:
"Családunk",


familyIntro:
"Családunk minden tagja munkájával, figyelmével és szeretetével hozzájárul ahhoz, hogy vendégeink különlegesnek érezzék magukat.",



kristinaRole:
"Megoldásokat talál és figyel a részletekre",


kristinaText:
"Kristina mindig megtalálja a megoldást. Ötleteivel, figyelmével és részletekre való odafigyelésével gondoskodik arról, hogy apartmanjaink minden része a helyén legyen.",




robertName:
"Robert",


robertRole:
"Az ötleteket valósággá alakítja",


robertText:
"Robert megvalósítja a megoldásokat, mindig készen áll javítani, fejleszteni és munkájával valósággá tenni az ötleteket.",




gabrijelaRole:
"Gondoskodik arról, hogy minden készen álljon a vendégek érkezése előtt",


gabrijelaText:
"Gabrijela gondoskodik arról, hogy minden rendezett és készen álljon vendégeink érkezése előtt.",




anaName:
"Ana-Marija",


anaRole:
"Az apartmanok tisztaságáról és rendjéről gondoskodik",


anaText:
"Ana-Marija odafigyelésével és munkájával biztosítja, hogy az apartmanok tiszták, rendezettek és készen álljanak a gondtalan pihenéshez.",




karlaRole:
"Az első mosolya és segítsége tartózkodása alatt",


karlaText:
"Karla fogadja vendégeinket, segít tartózkodásuk alatt, és gondoskodik arról, hogy otthon érezzék magukat.",




familyEnd:
"Minden apartman családunk egy részét hordozza. Valaki megtalálja az ötletet, valaki megvalósítja, valaki a tisztaságra, a szervezésre és az emberekre figyel.",storySmallTitle:
"A MI TÖRTÉNETÜNK",


storyTitle:
"Történetünk",


story1:
"Egy kis, szorgalmas család vagyunk Benkovcból, akik szeretjük az embereket, a tengert, a napsütést és az egyszerű pillanatokat, amelyek szebbé teszik az életet.",


story2:
"Apartmanjaink története abból a vágyból született, hogy olyan helyet hozzunk létre, ahol minden vendég kényelmesen, nyugodtan és szeretettel fogadva érezheti magát.",


story3:
"Minden, amit ma lát, saját munkával, erőfeszítéssel és e gyönyörű vidék iránti szeretettel készült.",


story4:
"A Robi & Kristina Apartmanok nem csak egy szálláshely. Életünk és emlékeink részei.",


story5:
"2017 óta vendégeinkkel együtt építjük ezt a különleges történetet.",


story6:
"Minden új évszak lehetőség arra, hogy fejlesszünk és még szebbé tegyük vendégeink tartózkodását.",


story7:
"A legnagyobb öröm számunkra, amikor vendégeink visszatérnek és ajánlanak minket másoknak.",


story8:
"Köszönjük, hogy minket választott és történetünk részévé vált.",


storyEnd:
"Szeretettel és hálával, ❤️ Robi & Kristina család",






emergencySmallTitle:
"FONTOS SZÁMOK",


emergency:
"Segélyhívó számok",


emergencyText:
"A legfontosabb telefonszámok vészhelyzet esetére tartózkodása alatt.",


police:
"Rendőrség",


firefighters:
"Tűzoltók",


ambulance:
"Mentők",


emergencyCases:
"Sürgős esetek",






footerNavigation:
"NAVIGÁCIÓ",


footerContact:
"KAPCSOLAT",


footerApartments:
"Robi & Kristina Apartmanok",


footerPlace:
"Az Ön nyugodt kis tengerparti pihenőhelye.",


footerWelcome:
"Szeretettel várjuk érkezését.",


footerLast:
"Minden vendég történetünk része.",


thanks:
"Köszönjük, hogy történetünk része ❤️"

}

};/* =========================================
   PROMJENA JEZIKA
========================================= */


let currentLanguage = "hr";





function setLanguage(language){



if(!translations[language]){

return;

}



currentLanguage = language;






/* PROMJENA SVIH TEKSTOVA */


document.querySelectorAll("[data-i18n]").forEach(element=>{


const key = element.getAttribute("data-i18n");



if(translations[language][key]){


element.textContent = translations[language][key];


}


});






/* NASLOV STRANICE */


document.title =
translations[language].pageTitle;







/* HTML JEZIK */


document.documentElement.lang = language;









/* PDF LINKOVI */


const guidePdf =
document.getElementById("guidePdf");


const rulesPdf =
document.getElementById("rulesPdf");


const terracePdf =
document.getElementById("terracePdf");





if(guidePdf){

guidePdf.href =
PDF_PATHS[language].guide;

}



if(rulesPdf){

rulesPdf.href =
PDF_PATHS[language].rules;

}



if(terracePdf){

terracePdf.href =
PDF_PATHS[language].terrace;

}









/* SKRIVANJE POČETNOG EKRANA */


const languageScreen =
document.getElementById("languageScreen");


const website =
document.getElementById("website");





if(languageScreen){

languageScreen.style.display="none";

}



if(website){

website.classList.remove("hidden");

}



}









/* =========================================
   SVAKI PUT PITAJ JEZIK
   NEMA PAMĆENJA
========================================= */


window.addEventListener(
"DOMContentLoaded",
()=>{



const languageScreen =
document.getElementById("languageScreen");



const website =
document.getElementById("website");





if(languageScreen){

languageScreen.style.display="flex";

}



if(website){

website.classList.add("hidden");

}







/* GODINA U FOOTERU */


const year =
document.getElementById("currentYear");



if(year){

year.textContent =
new Date().getFullYear();

}





});









/* =========================================
   WI-FI KOPIRANJE
========================================= */


const copyPassword =
document.getElementById("copyPassword");




if(copyPassword){


copyPassword.addEventListener(
"click",
()=>{



navigator.clipboard.writeText(
"2U2G2WHTK6"
);





if(currentLanguage==="en"){


alert("Password copied");


}
else if(currentLanguage==="hu"){


alert("A jelszó másolva");


}
else{


alert("Lozinka kopirana");


}



});


}/* =========================================
   MOBILNI MENI
========================================= */


const menuButton = document.getElementById("menuButton");

const navigation = document.getElementById("navigation");



if(menuButton && navigation){


menuButton.addEventListener("click",()=>{


navigation.classList.toggle("open");


});


}








/* =========================================
   ZATVARANJE MENIJA KLIKOM NA LINK
========================================= */


document.querySelectorAll("#navigation a")
.forEach(link=>{


link.addEventListener("click",()=>{


if(navigation){

navigation.classList.remove("open");

}


});


});
