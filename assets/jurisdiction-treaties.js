// IRS Table 1, income codes 15 (pensions) and 6 (portfolio dividends), plus
// Pub. 915 and directly reviewed treaty texts/protocols. Rates describe only
// U.S. source nonresident income; never reverse these rates for foreign pensions.
export const treatyTableURL="https://www.irs.gov/pub/irs-lbi/tax-treaty-table-1.pdf";
export const treatyDirectoryURL="https://www.irs.gov/businesses/international-businesses/united-states-income-tax-treaties-a-to-z";
export const treatyPensionGuide="https://www.irs.gov/businesses/the-taxation-of-foreign-pension-and-annuity-distributions";
// [pension rate, pension provision, portfolio dividend rate, dividend provision, social security provision, Table 1 page]
const rows={
"Australia":[0,"18(1)",15,"10(2), Protocol art. 6","18(2)",1],
"Austria":[0,"18(1)(a)",15,"10(2)","18(1)(b)",1],
"Bangladesh":[0,"19(1)",15,"10(2)","19(2)",1],
"Barbados":[0,"18(1)(a)",15,"10(2), as amended","18(1)(b)",1],
"Belgium":[0,"17(1)",15,"10(2)","17(2)",1],
"Bulgaria":[0,"17(1)",10,"10(2)","17(2)",1],
"Canada":[15,"XVIII(1)–(2), as amended",15,"X(2), as amended","XVIII(5), as amended",1],
"Chile":[15,"18(1)(a)–(b)",15,"10(2)","18(3)",1],
"China":[0,"17(1)",10,"9(2)","17(2)",1],
"Cyprus":[0,"23(1)",15,"12(2)","24",1],
"Czech Republic":[0,"19(1)(a)",15,"10(2)","19(1)(b)",1],
"Denmark":[30,"18(1)",15,"10(2), as amended","18(2)",2],
"Egypt":[0,"19(1)",15,"11(2)","20",2],
"Estonia":[0,"18(1)",15,"10(2)","18(2)",2],
"Finland":[0,"18(1)",15,"10(2), as amended","18(1)",2],
"France":[30,"18(1), 2004 Protocol art. III; 2009 Protocol art. VI",15,"10(2), as amended","18(1), as amended",2],
"Germany":[0,"18(1)–(2)",15,"10(2), as amended","18(5), 2006 Protocol",2],
"Greece":[0,"XI(2)",30,"IX","XIV(1)",2],
"Iceland":[0,"17(1), (4)",15,"10(2)","17(2)",2],
"India":[0,"20(1)–(4)",25,"10(2)","20(2)",2],
"Indonesia":[15,"21(1)",15,"11(2), as amended","22",2],
"Ireland":[0,"18(1)(a)",15,"10(2)","18(1)(b)",2],
"Israel":[0,"20(1)",25,"12(2)","21",2],
"Italy":[0,"18(1)",15,"10(2)","18(2)",2],
"Jamaica":[0,"19(1)(a)",15,"10(2), as amended","19(1)(b)",2],
"Japan":[0,"17(1)",10,"10(2)","17(1)",2],
"Kazakhstan":[0,"18(1)(a)",15,"10(2)","18(1)(b)",2],
"South Korea":[0,"23(1)",15,"12(2)","24",2],
"Latvia":[0,"18(1)",15,"10(2)","18(2)",2],
"Lithuania":[0,"18(1)",15,"10(2)","18(2)",3],
"Luxembourg":[0,"19(1)(a)",15,"10(2)","19(1)(b)",3],
"Malta":[0,"17(1)",15,"10(2)","17(2)",3],
"Mexico":[0,"19(1)(a)",10,"10(2), as amended","19(1)(b)",3],
"Morocco":[0,"19(1)",15,"10(2)","20(3)",3],
"Netherlands":[0,"19(1)–(3)",15,"10(2), as amended","19(4)",3],
"New Zealand":[0,"18(1)",15,"10(2), as amended","18(1)(b)",3],
"Norway":[0,"18(1)",15,"8(2), as amended","19, Protocol art. VIII",3],
"Pakistan":[0,"X(1)–(3)",30,"VII(2), as amended",null,3],
"Philippines":[30,"18(1)",25,"11(2)","19",3],
"Poland":[30,null,15,"11(2)",null,3],
"Portugal":[0,"20(1)(a)",15,"10(2)–(3)","20(1)(b)",3],
"Romania":[0,"16(1)",10,"10(2)","17",3],
"Slovak Republic":[0,"19(1)",15,"10(2)","19(1)(b)",3],
"Slovenia":[0,"18(1)",15,"10(2)","18(2)",3],
"South Africa":[15,"18(1)",15,"10(2)","18(2)",3],
"Spain":[0,"20(1)–(2)",15,"10(2), as amended","20(1)(b)",3],
"Sri Lanka":[0,"19(1)",15,"10(2)","19(2)",3],
"Sweden":[0,"19(1)",15,"10(2), as amended","19(2)",3],
"Switzerland":[0,"18(1)",15,"10(2)","19(4)",3],
"Thailand":[0,"20(1)",15,"10(2)","20(2)",3],
"Trinidad and Tobago":[0,"22(1)",30,"12(1)",null,3],
"Tunisia":[0,"18(1)",20,"10(2)","18(1)",3],
"Türkiye":[0,"18(1)",20,"10(2)","18(2)",3],
"Ukraine":[0,"19(2)",15,"10(2)","19(1)",3],
"United Kingdom":[0,"17(1)",15,"10(2)","17(3)",3],
"Venezuela":[0,"19(1)",15,"10(2)","19(2)",3],
};
// Extra country-specific qualifications, based on Table 1 footnotes or operative treaty text.
const ukResidenceTaxNote="The former UK remittance basis ended on April 6, 2025; transitional rules apply to earlier remittance-basis income and gains. Eligible new residents can claim four-year foreign income and gains (FIG) relief on qualifying foreign income, including certain pensions, in their first four UK tax years after at least ten consecutive nonresident tax years. Verify treaty entitlement independently, including any applicable Article 1(7) remittance limitation.";
const belgianAnnuity="Article 17(3) assigns qualifying annuities to the beneficial owner’s residence country alone. The contract must provide fixed periodic payments for life or a stated term in exchange for full and adequate consideration other than services.";
const belgianGovernment="Article 18(2) generally reserves government-service pensions to the paying country. Only the other country taxes them if the recipient both resides there and holds its nationality. Article 18(3) directs government business activities to Articles 14–17. Social Security follows Article 17(2).";
const belgianPension="Under Article 17(1), the beneficial owner’s residence country generally taxes ordinary pensions and must exempt amounts that the source country would exempt for its residents.";
const belgianSaving="Article 1(4)–(5) preserves U.S. citizenship taxation of annuities. The Article 18 saving-clause exception excludes U.S. citizens and individuals admitted for U.S. permanent residence when claiming benefits against the United States.";
const qualifications={
"Belgium":[belgianPension,belgianAnnuity,belgianGovernment,belgianSaving].join(" "),
"Canada":"Qualifying periodic pensions: source-country tax capped at 15% of gross payment (Art. XVIII(2)(a)); lump sums lack that cap. Article XVIII(3) defines pensions. Qualifying annuities: source-country tax capped at 15% of the portion taxable if the recipient resided in the source country (Art. XVIII(2)(b)); see Art. XVIII(4) for the annuity definition and source rules. Article XVIII(5), as amended, allocates U.S. Social Security to Canada for qualifying residents. Canada exempts 15% of U.S. Social Security under the treaty. Canadian domestic law (Income Tax Act § 110(1)(h)) allows a 50% total deduction for qualifying recipients continuously resident in Canada and receiving benefits since before January 1, 1996, and qualifying surviving spouses or common-law partners. Article XIX excludes pensions, so classify public-service retirement pay under Article XVIII.",
"Chile":"The signed convention controls: Article 18(1)(a) caps source-country tax on qualifying pensions at 15%; Article 18(1)(b) protects amounts that would be excluded in the source state. Article 18(2) governs public-service pensions, Article 18(3) leaves social-security-system payments with the paying country, and Protocol para. 4 specifies saving-clause exceptions. The older IRS table's Chile pension and Social Security entries do not match this text; use the treaty, not those table entries.",
"France":"The 2004 Protocol replaced Article 18; Article VI of the 2009 Protocol subsequently replaced the first sentence of Article 18(1). Covered past-employment pension distributions and specified social-security payments follow source-country taxation; Article 18(1) is excepted from the saving clause under Article 29(3)(a). Public-service pensions now fall under Article 18 rather than former Article 19(2). Existing treaty relief can materially reduce the incremental RBT benefit; distinguish covered plans and annuities.",
"Germany":"Articles 18(1)–(2) address ordinary pensions and annuities; Article 19 addresses government service. The 2006 Protocol adds Article 18(5), assigning covered Social Security and other public pensions (outside Article 19) to the residence state, with equivalent local Social Security treatment. Check the protocol and saving-clause exceptions.",
"United Kingdom":"Article 17(1) addresses periodic pensions; Article 17(4) annuities; Article 17(2) preserves source-country taxation of qualifying lump sums, including U.S. pension-plan lump sums. Article 17(3) covers Social Security. Article 19 addresses government service; check nationality and treaty residence rather than extending the private pension exemption to government pensions. "+ukResidenceTaxNote,
"Denmark":"Table 1 footnote c limits the pension exemption to specified continuously qualifying non-U.S. persons resident in Denmark receiving U.S. pensions before March 31, 2000. Footnote t distinguishes annuities, which are exempt. New electors should not assume the historic pension exception applies.",
"Bangladesh":"Table 1 footnote q distinguishes an annuity paid for services from one paid for other consideration; the exemption does not cover an annuity received for services.",
"China":"Table 1 footnote t excludes annuities from the listed pension provision.",
"India":"The pension exemption does not extend to lump sums (Table 1 footnote ii). The narrow U.S. Social Security exception concerns qualifying Indian residents/nationals and U.S. government service (IRS Pub. 915); most recipients need the ordinary rule.",
"Indonesia":"The 15% pension rate is distinct from exempt annuities paid for consideration other than the recipient's services (Table 1 footnote q).",
"Italy":"Table 1 footnote ii excludes specified lump-sum or severance payments arising from prior U.S. employment during U.S. residence. The existing U.S.-citizen Social Security exemption requires Italian citizenship (Pub. 915).",
"Ireland":"IRS Pub. 915 lists a citizen Social Security exemption, but the Treasury technical explanation describes the saving clause; reconcile actual entitlement before assuming relief. Article 18 distinguishes pensions and Social Security.",
"Jamaica":"Table 1 footnote p excludes specified pensions for employment performed while resident in the United States and annuities purchased during U.S. residence.",
"Netherlands":"Table 1 footnote ii describes conditions under which the exemption does not cover nonperiodic or lump-sum payments connected with U.S. employment and recent U.S. residence.",
"Pakistan":"Table 1 footnote j excludes specified employee pension distributions where employer contributions were deductible under U.S. tax law.",
"Philippines":"Table 1 footnote q distinguishes exempt annuities paid for other consideration from the 30% pension rate.",
"Poland":"The IRS table identifies no ordinary pension-rate article. Do not infer pension exemption merely from treaty status.",
"South Africa":"Table 1 footnote l limits the 15% pension rate when an early-withdrawal penalty applies; annuities purchased while not resident in the U.S. can be exempt.",
"Sri Lanka":"Table 1 footnote t excludes annuities from the pension provision.",
"Venezuela":"Table 1 footnote t excludes annuities from the pension provision.",
"Thailand":"Article 21(2) allocates government-service pensions generally to the paying state, with a residence/nationality exception; this is distinct from Article 20(1) private pensions. A remittance limitation can affect treaty benefits.",
"New Zealand":"Article 18 treats ordinary pensions/annuities separately from Article 19 government service; social security and a government pension require separate classification.",
};
const directSources={
"Belgium":[["U.S.–Belgium Convention, arts. 1, 17–18 (Nov. 27, 2006)","https://www.irs.gov/pub/irs-trty/belgiumtt06.pdf#page=22"]],
"Canada":[["Consolidated U.S.–Canada treaty, Art. XVIII","https://www.canada.ca/en/department-finance/programs/tax-policy/tax-treaties/country/united-states-america-convention-consolidated-1980-1983-1984-1995-1997-2007.html"],["Canada Revenue Agency — line 25600 (Social Security deduction)","https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-25600-additional-deductions.html"],["IRS Publication 597 — Article XVIII and Social Security","https://www.irs.gov/publications/p597"],["Canada treaty and protocols","https://www.irs.gov/businesses/international-businesses/canada-tax-treaty-documents"]],
"Chile":[["Convention, arts. 18–19 and Protocol para. 4","https://www.irs.gov/pub/irs-trty/chile-treaty-2010.pdf"],["Treasury technical explanation, art. 18","https://www.irs.gov/pub/irs-trty/chiletech-2010.pdf"]],
"France":[["2009 Protocol, art. VI (amending Article 18(1))","https://www.irs.gov/pub/irs-lbi/treaty-france-pr2-1132009.pdf#page=11"],["Treasury technical explanation of 2004 Protocol, arts. III–IV","https://www.irs.gov/pub/irs-trty/france_te__of_2004_protocol_103-32.pdf"]],
"Germany":[["Germany treaty, arts. 18–19","https://www.irs.gov/pub/irs-trty/germany.pdf"],["2006 Protocol, art. VIII","https://www.irs.gov/pub/irs-trty/germanprot06.pdf"]],
"United Kingdom":[["United Kingdom treaty documents and technical explanation","https://www.irs.gov/businesses/international-businesses/united-kingdom-uk-tax-treaty-documents"],["Finance Act 2025, § 40 — foreign income and gains reform", "https://www.legislation.gov.uk/ukpga/2025/8/section/40"], ["HMRC — four-year foreign income and gains regime", "https://www.gov.uk/guidance/check-if-you-can-claim-the-4-year-foreign-income-and-gains-regime"], ["HMRC RFIG45100 — qualifying foreign income", "https://www.gov.uk/hmrc-internal-manuals/residence-and-fig-regime-manual/rfig45100"]],
"Thailand":[["Thailand treaty, arts. 20–21","https://www.irs.gov/pub/irs-trty/thailand.pdf"]],
"New Zealand":[["New Zealand treaty, arts. 18–19","https://www.irs.gov/pub/irs-trty/newzld.pdf"]],
"Ireland":[["Treasury technical explanation","https://www.irs.gov/pub/irs-trty/iretech.pdf"]],
};
const countryDocuments={
  "Armenia": "https://www.irs.gov/businesses/international-businesses/armenia-tax-treaty-documents",
  "Australia": "https://www.irs.gov/businesses/international-businesses/australia-tax-treaty-documents",
  "Austria": "https://www.irs.gov/businesses/international-businesses/austria-tax-treaty-documents",
  "Azerbaijan": "https://www.irs.gov/businesses/international-businesses/azerbaijan-tax-treaty-documents",
  "Bangladesh": "https://www.irs.gov/businesses/international-businesses/bangladesh-tax-treaty-documents",
  "Barbados": "https://www.irs.gov/businesses/international-businesses/barbados-tax-treaty-documents",
  "Belarus": "https://www.irs.gov/businesses/international-businesses/belarus-tax-treaty-documents",
  "Belgium": "https://www.irs.gov/businesses/international-businesses/belgium-tax-treaty-documents",
  "Bulgaria": "https://www.irs.gov/businesses/international-businesses/bulgaria-tax-treaty-documents",
  "Canada": "https://www.irs.gov/businesses/international-businesses/canada-tax-treaty-documents",
  "Chile": "https://www.irs.gov/businesses/international-businesses/chile-tax-treaty-documents",
  "China": "https://www.irs.gov/businesses/international-businesses/china-tax-treaty-documents",
  "Cyprus": "https://www.irs.gov/businesses/international-businesses/cyprus-tax-treaty-documents",
  "Czech Republic": "https://www.irs.gov/businesses/international-businesses/czech-republic-tax-treaty-documents",
  "Denmark": "https://www.irs.gov/businesses/international-businesses/denmark-tax-treaty-documents",
  "Egypt": "https://www.irs.gov/businesses/international-businesses/egypt-tax-treaty-documents",
  "Estonia": "https://www.irs.gov/businesses/international-businesses/estonia-tax-treaty-documents",
  "Finland": "https://www.irs.gov/businesses/international-businesses/finland-tax-treaty-documents",
  "France": "https://www.irs.gov/businesses/international-businesses/france-tax-treaty-documents",
  "Georgia": "https://www.irs.gov/businesses/international-businesses/georgia-tax-treaty-documents",
  "Germany": "https://www.irs.gov/businesses/international-businesses/germany-tax-treaty-documents",
  "Greece": "https://www.irs.gov/businesses/international-businesses/greece-tax-treaty-documents",
  "Hungary": "https://www.irs.gov/businesses/international-businesses/hungary-tax-treaty-documents",
  "Iceland": "https://www.irs.gov/businesses/international-businesses/iceland-tax-treaty-documents",
  "India": "https://www.irs.gov/businesses/international-businesses/india-tax-treaty-documents",
  "Indonesia": "https://www.irs.gov/businesses/international-businesses/indonesia-tax-treaty-documents",
  "Ireland": "https://www.irs.gov/businesses/international-businesses/ireland-tax-treaty-documents",
  "Israel": "https://www.irs.gov/businesses/international-businesses/israel-tax-treaty-documents",
  "Italy": "https://www.irs.gov/businesses/international-businesses/italy-tax-treaty-documents",
  "Jamaica": "https://www.irs.gov/businesses/international-businesses/jamaica-tax-treaty-documents",
  "Japan": "https://www.irs.gov/businesses/international-businesses/japan-tax-treaty-documents",
  "Kazakhstan": "https://www.irs.gov/businesses/international-businesses/kazakhstan-tax-treaty-documents",
  "South Korea": "https://www.irs.gov/businesses/international-businesses/korea-tax-treaty-documents",
  "Kyrgyzstan": "https://www.irs.gov/businesses/international-businesses/kyrgyzstan-tax-treaty-documents",
  "Latvia": "https://www.irs.gov/businesses/international-businesses/latvia-tax-treaty-documents",
  "Lithuania": "https://www.irs.gov/businesses/international-businesses/lithuania-tax-treaty-documents",
  "Luxembourg": "https://www.irs.gov/businesses/international-businesses/luxembourg-tax-treaty-documents",
  "Malta": "https://www.irs.gov/businesses/international-businesses/malta-tax-treaty-documents",
  "Mexico": "https://www.irs.gov/businesses/international-businesses/mexico-tax-treaty-documents",
  "Moldova": "https://www.irs.gov/businesses/international-businesses/moldova-tax-treaty-documents",
  "Morocco": "https://www.irs.gov/businesses/international-businesses/morocco-tax-treaty-documents",
  "Netherlands": "https://www.irs.gov/businesses/international-businesses/netherlands-tax-treaty-documents",
  "New Zealand": "https://www.irs.gov/businesses/international-businesses/new-zealand-tax-treaty-documents",
  "Norway": "https://www.irs.gov/businesses/international-businesses/norway-tax-treaty-documents",
  "Pakistan": "https://www.irs.gov/businesses/international-businesses/pakistan-tax-treaty-documents",
  "Philippines": "https://www.irs.gov/businesses/international-businesses/philippines-tax-treaty-documents",
  "Poland": "https://www.irs.gov/businesses/international-businesses/poland-tax-treaty-documents",
  "Portugal": "https://www.irs.gov/businesses/international-businesses/portugal-tax-treaty-documents",
  "Romania": "https://www.irs.gov/businesses/international-businesses/romania-tax-treaty-documents",
  "Russia": "https://www.irs.gov/businesses/international-businesses/russia-tax-treaty-documents",
  "Slovak Republic": "https://www.irs.gov/businesses/international-businesses/slovak-republic-tax-treaty-documents",
  "Slovenia": "https://www.irs.gov/businesses/international-businesses/slovenia-tax-treaty-documents",
  "South Africa": "https://www.irs.gov/businesses/international-businesses/south-africa-tax-treaty-documents",
  "Spain": "https://www.irs.gov/businesses/international-businesses/spain-tax-treaty-documents",
  "Sri Lanka": "https://www.irs.gov/businesses/international-businesses/sri-lanka-tax-treaty-documents",
  "Sweden": "https://www.irs.gov/businesses/international-businesses/sweden-tax-treaty-documents",
  "Switzerland": "https://www.irs.gov/businesses/international-businesses/switzerland-tax-treaty-documents",
  "Tajikistan": "https://www.irs.gov/businesses/international-businesses/tajikistan-tax-treaty-documents",
  "Thailand": "https://www.irs.gov/businesses/international-businesses/thailand-tax-treaty-documents",
  "Trinidad and Tobago": "https://www.irs.gov/businesses/international-businesses/trinidad-tax-treaty-documents",
  "Tunisia": "https://www.irs.gov/businesses/international-businesses/tunisia-tax-treaty-documents",
  "Türkiye": "https://www.irs.gov/businesses/international-businesses/turkey-tax-treaty-documents",
  "Turkmenistan": "https://www.irs.gov/businesses/international-businesses/turkmenistan-tax-treaty-documents",
  "Ukraine": "https://www.irs.gov/businesses/international-businesses/ukraine-tax-treaty-documents",
  "Union of Soviet Socialist Republics (USSR)": "https://www.irs.gov/businesses/international-businesses/union-of-soviet-socialist-republics-ussr-tax-treaty-documents",
  "United Kingdom": "https://www.irs.gov/businesses/international-businesses/united-kingdom-uk-tax-treaty-documents",
  "Uzbekistan": "https://www.irs.gov/businesses/international-businesses/uzbekistan-tax-treaty-documents",
  "Venezuela": "https://www.irs.gov/businesses/international-businesses/venezuela-tax-treaty-documents"
};
const cis=["Armenia","Azerbaijan","Georgia","Kyrgyzstan","Moldova","Tajikistan","Turkmenistan","Uzbekistan"];
const remittance=["Cyprus","Ireland","Israel","Jamaica","Japan","Malta","Morocco","Thailand"];
// Article-level distinctions independently reviewed in the cited treaty/protocols.
const pensionArticles={
 "Belgium":{governmentNote:belgianGovernment+" "+belgianSaving,annuityNote:belgianAnnuity+" ",pensionNote:belgianPension+" "+belgianSaving},
 "Spain":{governmentNote:"Article 21(2) addresses government-service pensions separately, with residence and nationality conditions; check Article 1 saving clause and 2013 Protocol.",pensionNote:"Article 20(1)–(2) covers ordinary pensions and annuities; Article 20(1)(b) covers social security."},
 "Japan":{governmentNote:"Article 18(2) covers government-service pensions; Article 17 covers other retirement payments. Verify the saving clause and 2013 Protocol.",pensionNote:"Article 17(1) generally assigns ordinary pensions to the residence state. Classify social security and annuities separately."},
 "Mexico":{governmentNote:"Article 20(2) covers service pensions, generally paying-state tax subject to residence/nationality exception.",pensionNote:"Article 19(1)(a) ordinary pensions; Article 19(1)(b) social insurance and public pensions, subject to Article 20. Review saving-clause exceptions."},
 "Switzerland":{governmentNote:"Article 19 governs government service and Social Security; service pension and social insurance rules differ.",annuityNote:"Article 18(2) addresses annuities. ",pensionNote:"Article 18(1) ordinary employment pensions; subject to Article 19."},
 "Ireland":{governmentNote:"Article 19 government service; distinguish public-service pensions from Article 18 ordinary pensions and social insurance. Verify residence/nationality, saving clause and remittance limitations."},
 "South Africa":{governmentNote:"Article 19(2) addresses government pensions; paying-state rule subject to residence/nationality exception. Article 18 covers ordinary pensions."},
 "United Kingdom":{governmentNote:"Government-service pensions: Article 19(2), generally paying-state taxation; residence and nationality exception in 19(2)(b), business-service rule in 19(3), and Article 1(4)–(5) saving-clause conditions.",annuityNote:"Annuities: Article 17(4). ",pensionNote:"Periodic pensions: Article 17(1)(a)–(b); qualifying lump sums: Article 17(2). Article 1(5)(a) preserves specified benefits even under CBT. Article 18 covers pension schemes."},
 "France":{governmentNote:"Covered public-service pensions fall under amended Article 18 rather than former Article 19(2); see the 2004 Protocol, 2009 Protocol art. VI, and Article 29(3)(a).",annuityNote:"Verify whether the arrangement falls within amended Article 18 or a separate income provision. ",pensionNote:"Article 18(1), as amended by the 2009 Protocol art. VI, assigns covered past-employment pension distributions to the source state; Article 29(3)(a) excepts this paragraph from the saving clause. Verify payment classification and residence."},
 "Canada":{governmentNote:"Article XIX excludes pensions; apply Article XVIII to qualifying pensions with the saving clause and protocols.",annuityNote:"Qualifying annuities: source-country tax capped at 15% of the portion taxable if the recipient resided in the source country (Art. XVIII(2)(b)); see Art. XVIII(4) for the annuity definition and source rules. ",pensionNote:"Qualifying periodic pensions: source-country tax capped at 15% of gross payment (Art. XVIII(2)(a)); lump sums lack that cap. Article XVIII(3) defines pensions."},
 "Germany":{governmentNote:"Article 19(2) covers government-service pensions; distinguish Article 18(5) Social Security/public pensions under the 2006 Protocol.",annuityNote:"Article 18(2) addresses annuities. ",pensionNote:"Article 18(1)–(2) and Article 1 saving-clause exceptions require plan-specific review."},
 "Chile":{governmentNote:"Article 18(2) governs government-service pensions separately; Article 18(3) covers social-security-system payments.",pensionNote:"Article 18(1)(a)–(b) provides qualifying pension source-country cap and protection for source-state-exempt amounts; review Protocol paragraph 4."},
 "Thailand":{governmentNote:"Article 21(2) governs public-service pensions, generally paying-state taxation subject to residence/nationality exception.",pensionNote:"Article 20(1) governs ordinary pensions; remittance limitation can affect relief."},
 "New Zealand":{governmentNote:"Article 19 governs government service, distinct from Article 18 pensions.",pensionNote:"Article 18 covers ordinary pensions and annuities; verify separate categories and saving clause."}
};
const noClause="No pension-specific rate reduction appears in IRS Table 1.";
export function treatyDetail(country,status) {
  if(country==="Russia")return {label:"Partially suspended",pensionRate:null,dividendRate:null,article:null,ssArticle:null,note:"Pension and other substantive articles 5–21 and 23, and Article 1(4), are suspended effective August 16, 2024. Do not rely on prior pension or dividend reductions. Ordinary U.S. withholding applies absent another valid exception.",sources:[["IRS — Russia treaty suspension","https://www.irs.gov/businesses/international-businesses/russia-tax-treaty-documents"]]};
  if(country==="Belarus")return {label:"Limited Soviet-era treaty; partial suspension",pensionRate:30,dividendRate:30,article:null,ssArticle:null,note:"The 1973 U.S.–USSR treaty provides no ordinary pension or dividend rate reduction in Table 1. Suspension of Article III(1)(g) concerns specified trade-finance interest, not pensions. Belarus Resolution No. 686 (Dec. 21, 2026) extends its side of the suspension through December 31, 2027, effective January 1, 2027, according to the available reproduced text. IRS and U.S. Treasury guidance still list December 31, 2026 for the mutually agreed suspension; a U.S. extension remains unverified. The official Belarus register was not directly retrievable on Dec. 28, 2026.",sources:[["IRS — Belarus treaty and suspension","https://www.irs.gov/businesses/international-businesses/belarus-tax-treaty-documents"],["U.S. Treasury — mutual suspension notice, Dec. 17, 2024","https://home.treasury.gov/news/press-releases/jy2754"],["Belarus Resolution No. 686 — official register (direct retrieval unverified)","https://pravo.by/document/?guid=3961&p0=C22600686"],["Resolution No. 686 — reproduced text","https://bielarus.fyi/acts/C22600686/"]]};
  if(country==="Vietnam")return {label:"Signed in 2015; not in force",pensionRate:30,dividendRate:30,article:null,ssArticle:null,note:"Signed in 2015; not in force. As of December 15, 2026, the proposed amending protocol and approval procedures remain pending. No treaty withholding benefits are assumed.",sources:[["2015 signed agreement, Art. 29","https://www.treas.gov/system/files/131/Treaty-Vietnam-7-7-2015.pdf#page=35"],["Vietnam government news — December 15, 2026","https://vietnam.vnanet.vn/english/tin-van/vietnam-us-step-up-efforts-to-sign-protocol-amending-double-taxation-agreement-482302.html"],["IRS treaty directory",treatyDirectoryURL]]};
  if(status==="none")return {label:country==="Hungary"?"Treaty terminated":"No comprehensive individual income-tax treaty listed",pensionRate:30,dividendRate:30,article:null,ssArticle:null,note:country==="Hungary"?"The former treaty ceased to apply to withholding and other taxes from January 1, 2024. A separate Social Security agreement is not an income-tax treaty.":"No treaty-based pension, Social Security, or dividend reduction is assumed. Statutory credits and exclusions under CBT can still apply. The proposed nonresident tax framework does not require a treaty for foreign-source relief, but it cannot create an absent treaty benefit.",sources:[["IRS treaty directory",treatyDirectoryURL],...(country==="Hungary"?[["IRS treaty documents — Hungary",countryDocuments["Hungary"]],["IRS Form 8802 instructions — treaty termination","https://www.irs.gov/instructions/i8802"]]:[])]};
  if(cis.includes(country))return {label:"Limited 1973 U.S.–USSR treaty",pensionRate:30,dividendRate:30,article:null,ssArticle:null,note:"The successor-country convention is not a modern comprehensive treaty. IRS Table 1 lists no ordinary pension, Social Security or dividend reduction; Article III(1)(g) concerns certain trade-finance interest, not retirement income.",sources:[["IRS treaty documents — "+country,countryDocuments[country]||treatyDirectoryURL],["1973 U.S.–USSR treaty and successor countries","https://www.irs.gov/businesses/international-businesses/union-of-soviet-socialist-republics-ussr-tax-treaty-documents"],["IRS Table 1, pp. 1, 4",treatyTableURL+"#page=1"]]};
  const x=rows[country];
  if(!x)return {label:"Treaty status or provision unverified",pensionRate:null,dividendRate:null,article:null,ssArticle:null,note:"Do not count a treaty reduction without verifying the current text and effective dates. The ordinary nonresident rates provide a conditional benchmark, not a confirmed rate for this jurisdiction.",sources:[["IRS treaty directory",treatyDirectoryURL]]};
  const [pensionRate,article,dividendRate,dividendArticle,ssArticle,page]=x;
  return {label:"Income-tax treaty listed",pensionRate,article,dividendRate,dividendArticle,ssArticle,...pensionArticles[country],residenceTaxNote:country==="United Kingdom"?ukResidenceTaxNote:"",note:(qualifications[country]||(!article?noClause:"The pension article applies only to covered payments; identify saving-clause exceptions, beneficial ownership, residence, payment form and any separate government-service provision."))+(remittance.includes(country)?" IRS Table 1 footnote bbb also warns about remittance restrictions for qualifying nondomiciled residents.":""),sources:[...(directSources[country]||[]),["IRS Publication 901 — treaty-specific government payments (conditions; verify full treaty)","https://www.irs.gov/publications/p901"],["IRS Table 1, p. "+page+(country==="Chile"?" (see treaty-text correction above)":""),treatyTableURL+"#page="+page],["IRS treaty texts and protocols — "+country,countryDocuments[country]||treatyDirectoryURL]]};
}
// Residence-country treatment of income paid from outside the jurisdiction. Local
// pension records cover domestic plans only; these separate notes must never be
// substituted for domestic pension rules. Only individually reviewed entries.
export const crossBorderPensions={
"Brazil":{note:"Brazil's Receita Federal treats retirement and pension payments received from abroad as taxable through monthly Carnê-leão and the annual return, subject to applicable treaties or reciprocity. Brazil has no comprehensive U.S. income-tax treaty; confirm domestic reciprocity and credit limits, as well as U.S. withholding.",sources:[["Receita Federal, IRPF 2026 Q173 (foreign pensions)","https://www.gov.br/receitafederal/pt-br/centrais-de-conteudo/publicacoes/perguntas-e-respostas/dirpf/p-r-irpf-2026-v1-00-2026-04-23.pdf/#page=97"],["Receita Federal — overseas income","https://www.gov.br/receitafederal/pt-br/assuntos/meu-imposto-de-renda/pagamento/carne-leao/rendimentos"]]},
"Malaysia":{note:"Malaysia's individual-return guidance distinguishes qualifying exempt foreign income received in Malaysia, with conditions concerning taxation in the country of origin. Check the exemption applicable to the receipt year, source and pension classification. A U.S. election could change source-country tax status; do not assume an exemption survives without verification.",sources:[["HASiL 2026 Form BE notes, Part K","https://ef.hasil.gov.my/eBE2026/Pdf/Nota_BE_e.pdf#page=34"]]},
"Singapore":{note:"IRAS generally exempts individuals' overseas income received in Singapore, with exceptions. Verify whether the payment is truly overseas income and falls within an exception. The local absence of tax does not exempt U.S.-source pension or Social Security income from U.S. nonresident tax.",sources:[["IRAS — income received from overseas","https://www.iras.gov.sg/taxes/individual-income-tax/basics-of-individual-income-tax/what-is-taxable-what-is-not/income-received-from-overseas"]]},
"United Arab Emirates":{note:"The UAE has no general personal income tax; U.S. or third-country source taxation can remain. Confirm the draft's foreign tax-residence and customary-residence conditions despite the absence of personal income tax.",sources:[["UAE Ministry of Investment — financial aspects","https://www.invest.gov.ae/en/faq?mainCat=financial-aspects"]]},
"Canada":{note:"Under the U.S.–Canada treaty, qualifying U.S. Social Security received by residents of Canada is treated like Canada Pension Plan benefits, with a 15% exemption in Canada. Canadian domestic law (Income Tax Act § 110(1)(h)) allows a 50% total deduction for qualifying recipients continuously resident in Canada and receiving benefits since before January 1, 1996, and qualifying surviving spouses or common-law partners. U.S.-source private pensions are a separate Article XVIII category; the U.S. 15% periodic-payment cap need not equal final combined tax.",sources:[["Consolidated U.S.–Canada treaty, Art. XVIII","https://www.canada.ca/en/department-finance/programs/tax-policy/tax-treaties/country/united-states-america-convention-consolidated-1980-1983-1984-1995-1997-2007.html"],["Canada Revenue Agency — line 25600","https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-25600-additional-deductions.html"],["IRS Publication 597 — treaty pension rules","https://www.irs.gov/publications/p597"]]},
"Germany":{note:"Under amended Article 18(5), covered U.S. Social Security is taxable only in Germany for a treaty resident, treated like a German Social Security benefit. Distinguish ordinary pensions, annuities and government-service pensions, which have separate treaty rules.",sources:[["Germany treaty and 2006 Protocol, art. VIII","https://www.irs.gov/pub/irs-trty/germanprot06.pdf"]]},
"France":{note:"Under Article 18(1), as amended by Article VI of the 2009 Protocol, covered past-employment pensions and specified Social Security payments are assigned to the source state, with a saving-clause exception. A French resident with covered U.S.-source benefits must examine French relief under Article 24 and U.S. taxation; this is not a general exemption from both countries.",sources:[["2009 Protocol, art. VI (amending Article 18(1))","https://www.irs.gov/pub/irs-lbi/treaty-france-pr2-1132009.pdf#page=11"],["Treasury technical explanation of 2004 Protocol, arts. III–V","https://www.irs.gov/pub/irs-trty/france_te__of_2004_protocol_103-32.pdf"]]},
};
