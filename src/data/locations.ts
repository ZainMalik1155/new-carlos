export const locations = [
  "Acton","Agoura Hills","Alhambra","Altadena","Alta Loma","Anaheim","Arcadia","Artesia","Azusa","Baldwin Hill",
  "Baldwin Park","Bell Canyon","Bellflower","Bell Gardens","Beverly Hills","Beverlywood","Bloomington","Boyle Heights","Brea","Brentwood",
  "Buena Park","Burbank","Calabasas","Camarillo","Canoga Park","Carpinteria","Carson","Castaic","Castaic Canyons","Century City",
  "Cerritos","Channel Islands Beach","Chatsworth","Cheviot Hills","Chinatown","Chino","Chino Hills","Claremont","Colton","Commerce",
  "Compton","Corona","Coronita","Covina","Crenshaw","Culver City","Diamond Bar","Dodgertown","Downey","Downtown Los Angeles",
  "Duarte","East Hollywood","East Los Angeles","Echo Park","El Monte","El Rio","El Segundo","El Sereno","Encino","Fairfax",
  "Fillmore","Fontana","Gardena","Garden Grove","Glendale","Glendora","Goleta","Granada Hills","Hacienda Heights","Harbor City",
  "Harbor Gateway","Hawthorne","Hermosa Beach","Hidden Hills","Hollywood","Huntington Park","Inglewood","Jefferson Park","Jurupa Valley","Koreatown",
  "La Canada Flintridge","La Crescenta","Ladera Heights","Lake Hughes","La Mirada","Lancaster","La Palma","La Puente","La Verne","Lawndale",
  "Lincoln Heights","Loma Linda","Lomita","Long Beach","Los Alamitos","Los Feliz","Lynwood","Malibu","Manhattan Beach","Marina Del Rey",
  "Mar Vista","Maywood","Mira Loma","Mira Monte","Mission Hills","Monrovia","Montclair","Montebello","Montecito","Monterey Park",
  "Montrose","Moorpark","Newhall","Norco","North Hills","North Hollywood","Northridge","Norwalk","Oak Park","Oak View",
  "Ojai","Ontario","Oxnard","Pacific Palisades","Pacoima","Palmdale","Palms","Palos Verdes Peninsula","Panorama City","Paradise Cove",
  "Paramount","Pasadena","Pico Rivera","Playa Del Rey","Playa Vista","Point Dume","Pomona","Porter Ranch","Port Hueneme","Rancho Cucamonga",
  "Rancho Palos Verdes","Redondo Beach","Reseda","Rialto","Riverside","Rosemead","Rowland Heights","San Bernardino","San Dimas","San Fernando Valley",
  "San Gabriel","San Marino","San Pedro","Santa Ana","Santa Barbara","Santa Clarita","Santa Fe Springs","Santa Monica","Santa Paula","Saticoy",
  "Sawtelle","Sherman Oaks","Sierra Madre","Simi Valley","Somis","South El Monte","South Gate","South Los Angeles","South Pasadena","Southeast Los Angeles",
  "Stevenson Ranch","Studio City","Summerland","Sunland","Sun Valley","Sylmar","Tarzana","Temple City","Thousand Oaks","Topanga",
  "Torrance","Tujunga","Universal City","University Park","Upland","Valencia","Valley Village","Van Nuys","Venice","Ventura",
  "Verdugos City","View Park","Walnut","Watts","West Adams","Westchester","West Covina","West Hills","West Hollywood","Westlake",
  "West Lake Village","Westminster","Westwood","Whittier","Winnetka","Woodland Hills","Adelanto","Apple Valley","Crestline","Cathedral City",
  "Banning","Hesperia","Highland","Eastvale","Beaumont","Rancho Mirage","Grand Terrace","Helendale","Lucerne Valley","Lytle Creek",
  "Phelan","Pinon Hills","Redlands","Victorville","Wrightwood","Yucaipa","Lake Los Angeles","Roosevelt","Little Rock","Llano",
  "Quartz Hill","Rosamond","Bakersfield","Tehachapi","Delano","Mojave","California City","Ridgecrest","Wasco","Frazier Park",
  "Arvin","Lamont","Mcfarland","Lebec","Orange","Irvine","Newport Beach","Huntington Beach","Costa Mesa","Laguna Beach",
  "Fullerton","Tustin","Mission Viejo","Dana Point","San Clemente","Laguna Niguel","Yorba Linda","Laguna Hills","Aliso Viejo","La Habra"
];

export const slugify = (s: string) =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export const locationFromSlug = (slug: string) =>
  locations.find((l) => slugify(l) === slug);
