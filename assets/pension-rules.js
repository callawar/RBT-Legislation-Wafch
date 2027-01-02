// The comparison assumes a U.S. citizen who is a treaty resident of the named
// jurisdiction. Each row: employment pension, annuity, government service,
// statutory benefits, saving clause and exceptions, government allocation.
// C = paying-country nationality test, P = payer, X = special rule below.
// A blank final field uses the residence-and-nationality exception.
const instruments={
 "Australia": [
  [
   "Convention 1982",
   "https://www.irs.gov/pub/irs-trty/aus.pdf"
  ],
  [
   "Protocol 2001",
   "https://home.treasury.gov/system/files/131/Treaty-Australia-Protocol-9-27-2001.pdf"
  ]
 ],
 "Austria": [
  [
   "Convention 1996",
   "https://www.irs.gov/pub/irs-trty/austria.pdf"
  ]
 ],
 "Bangladesh": [
  [
   "Convention 2006",
   "https://home.treasury.gov/system/files/131/Treaty-Bangladesh-1-27-2004.pdf"
  ]
 ],
 "Barbados": [
  [
   "Convention 1984",
   "https://www.irs.gov/pub/irs-trty/barbados.pdf"
  ],
  [
   "Protocol 2004",
   "https://home.treasury.gov/system/files/131/Treaty-Barbados-Pr2-7-22-2004.pdf"
  ]
 ],
 "Belgium": [
  [
   "Convention 2006",
   "https://www.irs.gov/pub/irs-trty/belgiumtt06.pdf"
  ],
  [
   "Protocol 2006",
   "https://www.irs.gov/pub/irs-trty/belgiumprot06.pdf"
  ]
 ],
 "Bulgaria": [
  [
   "Convention 2007",
   "https://home.treasury.gov/system/files/131/Treaty-Bulgaria-2-23-2007.pdf"
  ],
  [
   "Protocol 2007",
   "https://home.treasury.gov/system/files/131/Treaty-Bulgaria-Protocol-at-Signing-2-23-2007.pdf"
  ],
  [
   "Protocol 2008",
   "https://home.treasury.gov/system/files/131/Treaty-Bulgaria-Protocol-2-26-2008.pdf"
  ]
 ],
 "Canada": [
  [
   "Convention 1980",
   "https://www.irs.gov/pub/irs-trty/canada.pdf"
  ],
  [
   "Protocol 2007",
   "https://home.treasury.gov/system/files/131/Treaty-Canada-Pr2-9-21-2007.pdf"
  ],
  [
   "Consolidated convention",
   "https://www.canada.ca/en/department-finance/programs/tax-policy/tax-treaties/country/united-states-america-convention-consolidated-1980-1983-1984-1995-1997-2007.html"
  ]
 ],
 "Chile": [
  [
   "Convention 2010",
   "https://www.irs.gov/pub/irs-trty/chile-treaty-2010.pdf"
  ],
  [
   "Notes 2010",
   "https://www.irs.gov/pub/irs-trty/chile-note-2010.pdf"
  ],
  [
   "Notes 2011",
   "https://www.irs.gov/pub/irs-trty/chile-note-2011.pdf"
  ],
  [
   "Notes 2012",
   "https://www.irs.gov/pub/irs-trty/chile-note-2012.pdf"
  ],
  [
   "Notes 2023",
   "https://www.irs.gov/pub/irs-trty/chile-note-2023.pdf"
  ]
 ],
 "China": [
  [
   "Convention 1984",
   "https://www.irs.gov/pub/irs-trty/china.pdf"
  ]
 ],
 "Cyprus": [
  [
   "Convention 1984",
   "https://www.irs.gov/pub/irs-trty/cyprus.pdf"
  ]
 ],
 "Czech Republic": [
  [
   "Convention 1993",
   "https://www.irs.gov/pub/irs-trty/czech.pdf"
  ]
 ],
 "Denmark": [
  [
   "Convention 2000",
   "https://www.irs.gov/pub/irs-trty/denmark2.pdf"
  ],
  [
   "Protocol 2006",
   "https://www.irs.gov/pub/irs-trty/denmarkprot06.pdf"
  ]
 ],
 "Egypt": [
  [
   "Convention 1980",
   "https://www.irs.gov/pub/irs-trty/egypt.pdf"
  ]
 ],
 "Estonia": [
  [
   "Convention 1998",
   "https://www.irs.gov/pub/irs-trty/estonia.pdf"
  ]
 ],
 "Finland": [
  [
   "Convention 1989",
   "https://www.irs.gov/pub/irs-trty/finland.pdf"
  ],
  [
   "Protocol 2006",
   "https://www.irs.gov/pub/irs-trty/finlandprot06.pdf"
  ]
 ],
 "France": [
  [
   "Convention 1994",
   "https://www.irs.gov/pub/irs-trty/france.pdf"
  ],
  [
   "Protocol 2004",
   "https://home.treasury.gov/system/files/131/Treaty-France-Protocol-8-12-2004.pdf"
  ],
  [
   "Protocol 2009",
   "https://home.treasury.gov/system/files/131/Treaty-France-Pr2-1-13-2009.pdf"
  ]
 ],
 "Germany": [
  [
   "Convention 1989",
   "https://www.irs.gov/pub/irs-trty/germany.pdf"
  ],
  [
   "Protocol 2006",
   "https://www.irs.gov/pub/irs-trty/germanprot06.pdf"
  ]
 ],
 "Greece": [
  [
   "Convention 1950",
   "https://www.irs.gov/pub/irs-trty/greece.pdf"
  ]
 ],
 "Iceland": [
  [
   "Convention 2007",
   "https://home.treasury.gov/system/files/131/Treaty-Iceland-10-22-2007.pdf"
  ]
 ],
 "India": [
  [
   "Convention 1989",
   "https://www.irs.gov/pub/irs-trty/india.pdf"
  ]
 ],
 "Indonesia": [
  [
   "Convention 1988",
   "https://www.irs.gov/pub/irs-trty/indo.pdf"
  ]
 ],
 "Ireland": [
  [
   "Convention 1997",
   "https://www.irs.gov/pub/irs-trty/ireland.pdf"
  ],
  [
   "Protocol 1999",
   "https://www.irs.gov/pub/irs-trty/irish-protocol-1999.pdf"
  ]
 ],
 "Israel": [
  [
   "Convention 1975",
   "https://www.irs.gov/pub/irs-trty/israel.pdf"
  ]
 ],
 "Italy": [
  [
   "Convention 1999",
   "https://home.treasury.gov/system/files/131/Treaty-Italy-8-24-1999.pdf"
  ]
 ],
 "Jamaica": [
  [
   "Convention 1980",
   "https://www.irs.gov/pub/irs-trty/jamaica.pdf"
  ]
 ],
 "Japan": [
  [
   "Convention 2003",
   "https://home.treasury.gov/system/files/131/Treaty-Japan-11-6-2003.pdf"
  ],
  [
   "Protocol 2003",
   "https://home.treasury.gov/system/files/131/Treaty-Japan-Protocol-11-10-2003.pdf"
  ],
  [
   "Protocol 2013",
   "https://home.treasury.gov/system/files/131/Treaty-Japan-Pr2-1-24-2013.pdf"
  ]
 ],
 "Kazakhstan": [
  [
   "Convention 1993",
   "https://www.irs.gov/pub/irs-trty/kazakh.pdf"
  ]
 ],
 "South Korea": [
  [
   "Convention 1976",
   "https://www.irs.gov/pub/irs-trty/korea.pdf"
  ]
 ],
 "Latvia": [
  [
   "Convention 1998",
   "https://www.irs.gov/pub/irs-trty/latvia.pdf"
  ]
 ],
 "Lithuania": [
  [
   "Convention 1998",
   "https://www.irs.gov/pub/irs-trty/lith.pdf"
  ]
 ],
 "Luxembourg": [
  [
   "Convention 1996",
   "https://treaties.un.org/doc/Publication/UNTS/Volume%202148/v2148.pdf#page=93"
  ],
  [
   "Protocol 2009",
   "https://www.govinfo.gov/content/pkg/CDOC-111tdoc8/pdf/CDOC-111tdoc8.pdf"
  ]
 ],
 "Malta": [
  [
   "Convention 2008",
   "https://home.treasury.gov/system/files/131/Treaty-Malta-8-8-2008.pdf"
  ]
 ],
 "Mexico": [
  [
   "Convention 1992",
   "https://www.irs.gov/pub/irs-trty/mexico.pdf"
  ],
  [
   "Protocol 2003",
   "https://home.treasury.gov/system/files/131/Treaty-Mexico-Pr2-10-26-2002.pdf"
  ]
 ],
 "Morocco": [
  [
   "Convention 1977",
   "https://www.irs.gov/pub/irs-trty/morocco.pdf"
  ]
 ],
 "Netherlands": [
  [
   "Convention 1992",
   "https://www.irs.gov/pub/irs-trty/nether.pdf"
  ],
  [
   "Protocol 2004",
   "https://home.treasury.gov/system/files/131/Treaty-Netherlands-Protocol-3-8-2004.pdf"
  ],
  [
   "Notes 2004",
   "https://home.treasury.gov/system/files/131/Treaty-Netherlands-Protocol-Note-3-8-2004.pdf"
  ]
 ],
 "New Zealand": [
  [
   "Convention 1982",
   "https://www.irs.gov/pub/irs-trty/newzld.pdf"
  ],
  [
   "Protocol 2008",
   "https://home.treasury.gov/system/files/131/Treaty-NewZealand-Protocol-12-1-2008.pdf"
  ]
 ],
 "Norway": [
  [
   "Convention 1971",
   "https://www.irs.gov/pub/irs-trty/norway.pdf"
  ],
  [
   "Protocol 1980",
   "https://www.irs.gov/pub/irs-trty/norway-1980-protocol.pdf"
  ]
 ],
 "Pakistan": [
  [
   "Convention 1957",
   "https://www.irs.gov/pub/irs-trty/us-pakistan-income-tax-treaty.pdf"
  ]
 ],
 "Philippines": [
  [
   "Convention 1976",
   "https://www.irs.gov/pub/irs-trty/philip.pdf"
  ]
 ],
 "Poland": [
  [
   "Convention 1974",
   "https://www.irs.gov/pub/irs-trty/poland.pdf"
  ]
 ],
 "Portugal": [
  [
   "Convention 1994",
   "https://www.irs.gov/pub/irs-trty/portugal.pdf"
  ]
 ],
 "Romania": [
  [
   "Convention 1973",
   "https://www.irs.gov/pub/irs-trty/romania.pdf"
  ]
 ],
 "Slovak Republic": [
  [
   "Convention 1993",
   "https://www.irs.gov/pub/irs-trty/slovak.pdf"
  ]
 ],
 "Slovenia": [
  [
   "Convention 1999",
   "https://www.irs.gov/pub/irs-trty/slovenia.pdf"
  ]
 ],
 "South Africa": [
  [
   "Convention 1997",
   "https://www.irs.gov/pub/irs-trty/safrica.pdf"
  ]
 ],
 "Spain": [
  [
   "Convention 1990",
   "https://www.irs.gov/pub/irs-trty/spain.pdf"
  ],
  [
   "Protocol 2013",
   "https://home.treasury.gov/system/files/131/Treaty-Spain-Protocol-1-14-2013.pdf"
  ]
 ],
 "Sri Lanka": [
  [
   "Convention 1985",
   "https://2017-2021.state.gov/wp-content/uploads/2019/02/04-712-Sri-Lanka-Taxation.pdf"
  ],
  [
   "Protocol 2002",
   "https://home.treasury.gov/system/files/131/Treaty-SriLanka-Protocol-9-20-2002.pdf"
  ],
  [
   "Treasury technical explanation",
   "https://home.treasury.gov/system/files/131/Treaty-SriLanka-Protocol-TE-9-20-2002.pdf"
  ]
 ],
 "Sweden": [
  [
   "1994 convention as amended",
   "https://data.riksdagen.se/dokument/sfs-1994-1617.html"
  ],
  [
   "2005 Protocol",
   "https://www.govinfo.gov/content/pkg/CDOC-109tdoc8/pdf/CDOC-109tdoc8.pdf"
  ]
 ],
 "Switzerland": [
  [
   "Convention 1996",
   "https://www.irs.gov/pub/irs-trty/swiss.pdf"
  ],
  [
   "Protocol 2009",
   "https://www.govinfo.gov/content/pkg/CDOC-112tdoc1/pdf/CDOC-112tdoc1.pdf"
  ]
 ],
 "Thailand": [
  [
   "Convention 1996",
   "https://www.irs.gov/pub/irs-trty/thailand.pdf"
  ]
 ],
 "Trinidad and Tobago": [
  [
   "Convention 1970",
   "https://www.irs.gov/pub/irs-trty/trinidad.pdf"
  ]
 ],
 "Tunisia": [
  [
   "Convention 1985",
   "https://www.irs.gov/pub/irs-trty/tunisia.pdf"
  ]
 ],
 "Türkiye": [
  [
   "Convention 1996",
   "https://www.irs.gov/pub/irs-trty/turkey.pdf"
  ]
 ],
 "Ukraine": [
  [
   "Convention 1994",
   "https://www.irs.gov/pub/irs-trty/ukrain.pdf"
  ]
 ],
 "Union of Soviet Socialist Republics (USSR)": [
  [
   "Convention 1973",
   "https://www.irs.gov/pub/irs-trty/ussr.pdf"
  ]
 ],
 "United Kingdom": [
  [
   "Convention 2001",
   "https://home.treasury.gov/system/files/131/Treaty-UK-7-24-2001.pdf"
  ],
  [
   "Protocol 2001",
   "https://home.treasury.gov/system/files/131/Treaty-UK-Protocol-7-19-2002.pdf"
  ],
  [
   "Notes 2001",
   "https://home.treasury.gov/system/files/131/Treaty-UK-Notes-7-24-2001.pdf"
  ]
 ],
 "Venezuela": [
  [
   "Convention 1999",
   "https://www.irs.gov/pub/irs-trty/venezu.pdf"
  ]
 ]
};
const provisions={
 "Australia": ["18(1)", "18(3)", "19", "18(2)", "1(3)–(4)", "C"],
 "Austria": ["18(1)(a)", "18(2)", "19(1)", "18(1)(b)", "1(4)–(5)", "C"],
 "Bangladesh": ["19(1)", "19(3)", "20(2)", "19(2)", "1(2)–(3)"],
 "Barbados": ["18(1)(a)", "18(2)", "19", "18(1)(b)", "1(3)–(4)", "C"],
 "Belgium": ["17(1)(a)", "17(3)", "18(2)", "17(2)", "1(4)–(5)"],
 "Bulgaria": ["17(1)", "17(3)", "18(2)", "17(2)", "1(4)–(5)"],
 "Canada": ["XVIII(1)–(2)", "XVIII(2)(b)", "XIX", "XVIII(5)", "XXIX(2)–(3)", "X"],
 "Chile": ["18(1)", "18(1)", "18(2)", "18(3)", "Protocol ¶4"],
 "China": ["17(1)", "21(1),(3)", "18(2)", "17(2)", "Protocol ¶2"],
 "Cyprus": ["23(1)", "23(2)", "22", "24", "4(3)–(4)", "C"],
 "Czech Republic": ["19(1)(a)", "19(2)", "20", "19(1)(b)", "1(3)–(4)", "C"],
 "Denmark": ["18(1)", "18(3)", "19(2)", "18(2)", "1(4)–(5)"],
 "Egypt": ["19(1)", "19(2)", "21(1)", "20", "6(3)–(4)", "C"],
 "Estonia": ["18(1)", "18(3)", "19(2)", "18(2)", "1(4)–(5)"],
 "Finland": ["18(1)(a)", "18(2)", "19(2)", "18(1)(b)", "1(4)–(5)"],
 "France": ["18(1)", "18(1)", "18(1)", "18(1)", "29(2)–(3)", "X"],
 "Germany": ["18(1)", "18(2)", "19(2)", "18(5)", "1(4)–(5)"],
 "Greece": ["XI(2)", "XI(2)", "XI(1)", "-", "XIV(1)", "P"],
 "Iceland": ["17(1)", "17(3)", "18(2)", "17(2)", "1(4)–(5)"],
 "India": ["20(1),(3)", "20(1),(4)", "19(2)", "20(2)", "1(3)–(4)"],
 "Indonesia": ["21(1)", "21(2)", "18(2)", "22", "28(3)–(4)", "P"],
 "Ireland": ["18(1)(a)", "18(2)", "19(2)", "18(1)(b)", "1(4)–(5)"],
 "Israel": ["20(1)", "20(2)", "22", "21", "6(3)–(4)", "C"],
 "Italy": ["18(1)", "18(4)", "19(2)", "18(2)", "1(2)–(3)"],
 "Jamaica": ["19(1)(a)", "19(2)", "20(2)", "19(1)(b)", "1(3)–(4)"],
 "Japan": ["17(1)", "17(2)", "18(2)", "17(1)", "1(4)–(5)"],
 "Kazakhstan": ["18(1)(a)", "18(3)", "18(2)", "18(1)(b)", "1(3)–(4)"],
 "South Korea": ["23(1)", "23(2)", "22", "24", "4(4)–(5)", "C"],
 "Latvia": ["18(1)", "18(3)", "19(2)", "18(2)", "1(4)–(5)"],
 "Lithuania": ["18(1)", "18(3)", "19(2)", "18(2)", "1(4)–(5)"],
 "Luxembourg": ["19(1)(a)", "19(2)", "20(2)", "19(1)(b)", "1(3)–(4)"],
 "Malta": ["17(1)(a)", "17(3)", "19(2)", "17(2)", "1(4)–(5)"],
 "Mexico": ["19(1)(a)", "19(2)", "20(2)", "19(1)(b)", "1(4)–(5)"],
 "Morocco": ["19(1)", "19(2)", "17", "-", "20(3)–(4)", "C"],
 "Netherlands": ["19(1)", "19(1),(5)", "20(2)", "19(4)", "24(1)–(2)"],
 "New Zealand": ["18(1)(a)", "18(2)", "19(2)", "18(1)(b)", "1(3)–(4)"],
 "Norway": ["18(1)", "18(2)", "17", "19", "22(3)", "C"],
 "Pakistan": ["X(1)", "X(1)", "IX", "-", "II(1)(i)", "X"],
 "Philippines": ["18(1)", "18(2)", "20", "19", "6(3)–(4)", "C"],
 "Poland": ["-", "-", "19", "-", "5(3)–(4)", "C"],
 "Portugal": ["20(1)(a)", "20(2)", "21(2)", "20(1)(b)", "Protocol ¶1(b)–(c)"],
 "Romania": ["16(1)", "16(2)", "18", "17", "4(3)–(4)", "C"],
 "Slovak Republic": ["19(1)(a)", "19(2)", "20", "19(1)(b)", "1(3)–(4)", "C"],
 "Slovenia": ["18(1)", "18(3)", "19(2)", "18(2)", "1(4)–(5)"],
 "South Africa": ["18(1)(a)", "18(3)", "19(2)", "18(2)", "1(4)–(5)"],
 "Spain": ["20(1)(a)", "20(2)", "21(2)", "20(1)(b)", "1(3)–(4)"],
 "Sri Lanka": ["19(1)", "22(1)–(2)", "20", "19(2)", "1(3)–(4)", "C"],
 "Sweden": ["19(1)", "19(1)", "20(2)", "19(2)", "1(4)–(5)"],
 "Switzerland": ["18(1)", "18(2)", "19(2)", "19(4)", "1(2)–(3)"],
 "Thailand": ["20(1)", "20(3)", "21(2)", "20(2)", "1(2)–(3)"],
 "Trinidad and Tobago": ["22(1)", "22(1)", "20", "-", "3(3)–(4)", "C"],
 "Tunisia": ["18(1)(a)", "18(2)", "19(2)", "18(1)(b)", "22(2)–(3)", "X"],
 "Türkiye": ["18(1)", "18(3)", "19(2)", "18(2)", "1(3)–(4)"],
 "Ukraine": ["19(2)", "21", "18(2)", "19(1)", "1(3)–(4)"],
 "Union of Soviet Socialist Republics (USSR)": ["-", "-", "VI(1)(a)", "-", "VII", "X"],
 "United Kingdom": ["17(1)(a)", "17(4)", "19(2)", "17(3)", "1(4)–(5)"],
 "Venezuela": ["19(1)", "19(3)", "20(2)", "19(2)", "1(4)–(5)"]
};
const soviet="Union of Soviet Socialist Republics (USSR)";
const successors=["Armenia","Azerbaijan","Belarus","Georgia","Kyrgyzstan","Moldova","Tajikistan","Turkmenistan","Uzbekistan"];
const key=c=>successors.includes(c)?soviet:c;
const place=c=>["United Kingdom","Netherlands","Philippines","Czech Republic","Slovak Republic","United Arab Emirates","Bahamas"].includes(c)?"the "+c:c;
const usesPeriodic=["Australia","Cyprus","Egypt","Greece","India","Israel","Morocco","Norway","Philippines","Romania","South Korea"];
const lumpIncluded=["Bangladesh","Estonia","Latvia","Lithuania","Slovenia","South Africa","Türkiye"];
const statutoryExempt=["Australia","Austria","Bangladesh","Barbados","Belgium","Bulgaria","Chile","Cyprus","Czech Republic","Denmark","Estonia","Finland","France","Iceland","India","Indonesia","Jamaica","Kazakhstan","Latvia","Lithuania","Luxembourg","Malta","Mexico","Netherlands","New Zealand","Norway","Philippines","Slovak Republic","Slovenia","South Africa","South Korea","Sri Lanka","Sweden","Thailand","Türkiye","Ukraine"];
const conditions={
  Australia:"Article 18(4) requires periodic payments for retirement, death or qualifying employment injuries.",
  Belgium:"Article 17(1)(b) protects amounts exempt for a resident of the source state. Article 1(5)(a) already preserves that rule.",
  Bulgaria:"The 2008 Protocol preserves the Article 17(2) social security exception.",
  Canada:"Article XVIII(2)(a) caps U.S. tax on periodic pensions at 15% of gross. The cap excludes lump sums. Article XVIII(1) limits Canadian inclusion to the amount taxable to a U.S. resident.",
  Chile:"Article 18(1)(b) protects qualifying tax-exempt amounts. Protocol ¶ 18 includes Chilean DL 3500 benefits in Article 18(3).",
  Denmark:"Article 18(1)(b) preserves residence-only treatment for a resident already receiving the covered pension before entry into force. Article 18(1)(c) determines source.",
  Estonia:"Article 18(1) also protects the portion excluded in the other country under its resident rules.",
  France:"The 2009 Protocol, Art. VI, covers periodic and lump-sum payments for past employment. Article 29(3)(a) already protects Article 18(1).",
  Germany:"The 2006 Protocol separates social insurance under Article 18(5) from a pension for government service under Article 19.",
  India:"Article 20(3) requires periodic payments for services or employment injuries. A lump sum falls outside that definition.",
  Italy:"Under Article 18(3), the former residence country alone taxes specified lump sums or severance for work there while resident there after a move to the other country.",
  Jamaica:"Article 19(1)(a) also allows U.S. tax on a pension for work in the United States while resident there.",
  Kazakhstan:"The exchange of notes corrects Article 1(4)(a) to include Article 18(1)(b).",
  Latvia:"Article 18(1) protects the portion the other country would exclude for a resident.",
  Lithuania:"Article 18(1) protects the portion the other country would exclude for a resident.",
  Malta:"Article 17(1)(b) preserves qualifying source-state exemptions under Article 1(5)(a).",
  Netherlands:"Article 19(2) preserves source taxation for certain nonperiodic employment payments or annuity buyouts after residence there within five years. Article 19(3) protects qualifying rollovers.",
  Slovenia:"Article 18(1) protects amounts previously included in taxable income in the other country under its terms.",
  "South Africa":"The 15% ceiling in Article 18(1)(a) excludes distributions subject to an early-withdrawal penalty.",
  "United Kingdom":"Article 17(2) gives the United States sole taxing rights over a qualifying lump sum from a U.S. pension scheme paid to a U.K. treaty resident. Article 17(1)(b) protects qualifying U.S.-exempt amounts."
};
const remit=["Cyprus","Ireland","Israel","Jamaica","Japan","Malta","Morocco","Thailand","United Kingdom"];
const special=c=>[conditions[c],remit.includes(c)?"If local tax depends on remittance, check the treaty limit on relief for income left abroad.":""].filter(Boolean).join(" ");
const domestic="For a nonresident elector, I.R.C. §§ 864(c) and 872 exclude foreign-source payments outside the U.S. business-income rules, subject to the trust rules in proposed § 900(a)(7)–(8).";
const noWaiver="Proposed § 900(a)(6) supplies no separate exemption for this payment.";
export function limited(c){
  if(c==="Hungary")return "The former treaty ceased to apply for tax years starting in 2024.";
  if(c==="Vietnam")return "Signed in 2015; not in force. The agreement supplies no current pension exemption.";
  if(c==="Russia")return "The United States and Russia suspended the pension article on August 16, 2024, together with Articles 5–21 and 23 and Article 1(4).";
  if(c==="Taiwan"||!c||c==="unknown")return "No pension exemption has been verified for this selection.";
  if(successors.includes(c))return "The 1973 U.S.–USSR convention has no private pension or annuity article. Article VII preserves citizenship taxation."+(c==="Belarus"?" The Article III(1)(g) interest issue does not change pension treatment.":"");
  return "No comprehensive U.S. income tax treaty applies here.";
}
export function primaryPensionSources(c){
  return [...(instruments[key(c)]||[]),["IRS treaty directory","https://www.irs.gov/businesses/international-businesses/united-states-income-tax-treaties-a-to-z"],["IRS Table 1 and footnotes","https://www.irs.gov/pub/irs-lbi/tax-treaty-table-1.pdf"],["IRS pension withholding","https://www.irs.gov/individuals/international-taxpayers/pensions-and-annuity-withholding"],["I.R.C. § 871","https://uscode.house.gov/view.xhtml?req=granuleid:USC-prelim-title26-section871&num=0&edition=prelim"]];
}
function government(c,us){
  const data=provisions[key(c)];
  if(!data)return "No treaty exemption for government service is assumed.";
  const [, ,g,,,mode]=data, pay=us?"the United States":place(c), host=place(c);
  const cite="Article "+g+". ";
  if(successors.includes(c))return cite+"The government remuneration rule requires citizenship of the paying country and qualifying public functions. It does not name retirement pensions. No pension exemption is assumed.";
  if(c==="Canada")return "Article XIX excludes pensions. Article XVIII applies the ordinary pension rules to qualifying government pensions."+(us?" The 15% cap covers periodic payments only.":" The cross-border limit does not cover a Canadian payment to a Canadian resident.");
  if(c==="France")return "Article 18(1) governs covered past-employment pensions, including government service. "+(us?"The United States alone taxes a covered U.S. pension paid to a French treaty resident.":"Its cross-border rule excludes a French pension paid to a French treaty resident.");
  if(c==="Pakistan")return "Article IX(1) exempts qualifying U.S. government payments in Pakistan only if the U.S. citizen is not ordinarily resident there. Article IX(2) has separate citizenship and U.S. immigration conditions.";
  if(c==="Tunisia")return cite+(us?"The United States retains taxing rights over its citizen under paragraph (2)(b). Tunisia can also tax as the residence country.":"The cross-border government pension rule does not cover a Tunisian pension paid to a Tunisian resident.");
  if(mode==="C")return cite+"For covered government functions, "+pay+" retains taxing rights on a pension it pays to its own "+(c==="Trinidad and Tobago"?"national":"citizen")+". The article exempts the payment in the other country."+(us?"":" Residence alone does not establish citizenship.")+(["Egypt","Israel","Philippines"].includes(c)?" The article also contains a separate route for certain third-country citizens.":"")+(c==="Romania"?" Confirm the payment qualifies as an annuity or similar public-service benefit.":"");
  if(mode==="P")return cite+"Only "+pay+" taxes a pension for qualifying public service.";
  if(!us)return cite+"The pension for service to "+host+" stays taxable there under the paying-country rule. The exception for a resident and national of the other country does not apply to this local payment.";
  return cite+"Only the United States taxes a covered U.S. civil-service pension unless you also hold "+host+"’s nationality"+(c==="Jamaica"?" and held it when you performed the services":"")+". In that case, only "+host+" taxes the pension under the article."+(c==="Germany"?" Article 19(2)(b)(bb) also shifts tax if the United States exempts the pension because all services took place in Germany.":"");
}

function saving(r){return r[4].replace("Protocol ","Protocol ").replace(/^(?!Protocol)/,"Art. ")}

function privateRule(c,ann,us){
  const r=provisions[key(c)],host=place(c);
  if(!r||successors.includes(c))return limited(c);
  const a=ann?r[1]:r[0],cite="Article "+a+". ";
  if(c==="Poland")return "The 1974 convention has no private pension or annuity article. Article 19 concerns government service only.";
  if(c==="Pakistan")return "Article II(1)(i) excludes U.S. citizens from its definition of a Pakistan resident. Article X(3) also excludes specified funds, including U.S. employee plans with deductible employer contributions. Proposed § 900(a)(6) does not name this residence definition. No exemption is assumed.";
  if(c==="Canada")return !us?"Article XVIII(1)–(2) covers cross-border payments. A Canadian payment to a Canadian treaty resident does not qualify.":ann?"Art. XVIII(2)(b) caps tax at 15% of the amount taxable in the United States, excluding specified surrenders, redemptions and deductible-cost contracts.":"Article XVIII(2)(a) limits U.S. tax to 15% of gross payment for a qualifying periodic pension. Canada can also tax under Article XVIII(1). The cap excludes lump sums.";
  if(ann&&c==="China")return "Article 17(1) requires past employment. A separate purchased annuity falls outside that rule. Article 21(3) permits source tax on cross-border other income.";
  if(ann&&c==="Sri Lanka")return "Article 19(1) requires past employment. Article 22(2) permits source taxation of a separate cross-border annuity classified as other income.";
  if(ann&&c==="Ukraine")return "Article 19(2) requires past employment. Under Article 21, a separate annuity classified as other income belongs to the residence country unless attributable to a permanent establishment or fixed base.";
  if(ann&&c==="Venezuela")return "Article 19(3) reserves tax on a qualifying cross-border annuity to its source country."+(us?" The United States therefore keeps taxing rights.":" The article does not govern a local annuity.");
  if(ann&&c==="Chile")return "Article 18(1) requires pension or similar remuneration. A purchased annuity does not qualify merely because it funds retirement. No 15% cap is assumed for it.";
  if(c==="France")return "Article 18(1), as amended in 2009, "+(ann?"requires past employment for the pension rule. It does not establish an exemption for a separate purchased annuity.":us?"reserves taxation of covered U.S. past-employment pensions to the United States, including lump sums.":"requires a resident of the other country. It does not cover a French pension paid to a French treaty resident.");
  if(!us&&(!ann&&["Denmark","India","Indonesia","Chile","South Africa"].includes(c)||["Greece","India"].includes(c)))return cite+"The payment must cross the treaty border. A local payment to a resident of the same country falls outside this rule.";
  if(!ann&&us){
    if(c==="Denmark")return cite+"The United States alone taxes covered U.S. pension distributions, subject to the pre-existing recipient exception.";
    if(["Chile","Indonesia","South Africa"].includes(c))return cite+"Both countries can tax a covered payment. The treaty caps U.S. tax at 15% of gross if its conditions are met.";
  }
  if(!ann&&c==="Philippines")return cite+"The country where the services were performed can tax the periodic pension. "+(us?"U.S. service preserves U.S. taxing rights.":"The article does not promise exclusive residence taxation.");
  let result=cite+"Only "+host+" can tax "+(ann?"an annuity meeting the treaty definition":usesPeriodic.includes(c)?"a covered periodic pension for past work":"a covered pension for past work")+" under this rule.";
  if(!ann&&!us&&usesPeriodic.includes(c))result+=" Do not apply this rule to lump sums.";
  if(!ann&&lumpIncluded.includes(c))result+=" It covers periodic and qualifying single payments.";
  if(ann&&us&&["Jamaica","South Africa"].includes(c))result+=" The United States can also tax an annuity bought there while you were a U.S. resident.";
  if(ann&&us&&c==="Netherlands")result+=" Article 19(2)–(3) separately addresses certain buyouts and rollovers.";
  return result;
}
function publicRule(c){
  const r=provisions[key(c)];
  if(!r||r[3]==="-")return "No separate exemption is assumed for local social insurance.";
  if(statutoryExempt.includes(c)){
    const except=c==="Chile"?"Protocol ¶ 4":c==="Norway"?"22(3)(a)":r[4].replace(/\(\d\)–\((\d)\)/,"($1)")+"(a)";
    return "Only "+place(c)+" can tax covered local statutory benefits paid to a U.S. citizen (Arts. "+r[3]+", "+except+").";
  }
  if(c==="Japan")return "Article 17(1) assigns social security to the residence country, but Article 1(4)–(5) preserves U.S. citizenship taxation.";
  if(c==="China")return "Article 17(2) assigns statutory benefits to China. Protocol ¶ 2 preserves U.S. tax on citizens.";
  if(["Portugal","Spain","Venezuela"].includes(c))return "Article "+r[3]+" permits source tax on statutory benefits without assigning exclusive rights.";
  return "Article "+r[3]+" addresses cross-border statutory benefits. No exemption is assumed for a local benefit paid to a local resident.";
}
export function localRule(c,k){
  const r=provisions[key(c)],gov=k==="government",ann=k==="private";
  if(!r)return null;
  const base=gov?publicRule(c)+" "+government(c,false):privateRule(c,ann,false);
  const existing=gov&&statutoryExempt.includes(c);
  const localOnly=!gov&&(!ann&&["France","Denmark","Indonesia","South Africa","Chile","Philippines"].includes(c)||ann&&["France","China","Sri Lanka","Venezuela","Chile"].includes(c)||["Canada","India","Greece"].includes(c));
  const no=successors.includes(c)||c==="Pakistan"||c==="Poland"&&!gov;
  if(c==="France"&&gov)return {current:base,effect:"Article 29(3)(a) already protects Article 18(1). Proposed § 900(a)(6) adds no exemption for covered statutory benefits. A local service pension instead depends on the nonresident source rules.",existing:true};
  if(c==="Canada"&&gov)return {current:base,effect:noWaiver+" "+domestic};
  if(c==="Tunisia"&&gov)return {current:base,effect:noWaiver+" "+domestic};
  const current=base+(no?"":existing?" That existing exemption applies to the statutory benefit. Check the separate citizenship reservation for government service under "+saving(r)+".":localOnly?"":" Under "+saving(r)+", the United States can still tax its citizens except for protected benefits.");
  const effect=c==="Pakistan"?"No treaty saving is counted. Proposed § 900(a)(6) does not resolve that definition. The election can still change U.S. tax through the nonresident source rules.":no||localOnly?noWaiver+" "+domestic:existing?"RBT adds no U.S. tax saving on that statutory benefit. For a qualifying civil-service pension, § 900(a)(6) would remove a citizenship override of exclusive local taxing rights under Article "+r[2]+".":(gov?"For a payment reserved to the residence country, ":"")+ "proposed § 900(a)(6) would prevent the United States from using "+saving(r)+" to override an exclusive foreign taxing right. It creates no exemption where the article permits both countries to tax.";
  return {current,effect:effect[0].toUpperCase()+effect.slice(1),existing};
}

export function usPension(c){
  const r=provisions[key(c)],limitedTreaty=successors.includes(c),none=!r||limitedTreaty;
  const pension=none?"The United States can tax the U.S.-source taxable portion. RBT does not exempt it.":privateRule(c,false,true);
  const annuity=none?"No separate annuity reduction applies in this comparison.":privateRule(c,true,true);
  const governmentPay=government(c,true);
  const noChange=none||["Pakistan","Poland"].includes(c);
  const current=noChange?(none?limited(c):c==="Pakistan"?"Treaty residence is the threshold issue under Article II(1)(i).":"Article 5(3) preserves citizenship taxation. No private pension article applies.")+" U.S. tax applies to taxable distributions, excluding basis and qualifying tax-free payments.":"Under "+saving(r)+", the United States can tax its citizens despite a treaty allocation, except where the treaty protects a specific benefit. "+(c==="France"?"Article 29(3)(a) protects Article 18(1) already.":c==="Canada"?"Article XXIX(3)(a) protects Article XVIII(1), but omits the paragraph 2 source-tax caps.":"Treaty residence alone does not establish a current U.S. exemption.");
  const change=c==="Pakistan"?"The bill does not specify whether § 900(a)(6) reaches the citizenship exclusion in Article II(1)(i). Do not assume exemption.":noChange?"Electing RBT does not erase U.S. source tax. "+noWaiver:"Under proposed § 900(a)(6), the United States would waive "+saving(r)+" where it blocks treaty relief from double taxation. An article permitting U.S. source tax still applies.";
  const caveat=special(c)+(usesPeriodic.includes(c)?" Lump sums require a separate analysis.":"");
  return {current,change,pension,annuity,governmentPay,caveat};
}
export function usPensionSummary(c){
  const x=usPension(c);
  return [x.change,x.pension,x.caveat,"Purchased annuity. "+x.annuity,"Government service. "+x.governmentPay].filter(Boolean).join(" ");
}
