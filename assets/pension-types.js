// Local pension taxation research; category and source audit, December 29, 2026.
// Pension types: private = individually arranged; government = statutory/public service; occupational = employer-sponsored.
// Status concerns residence jurisdiction taxation of a locally earned and paid pension; audit indicates strength of independent evidence.
export const pensionSourceDate="December 29, 2026";
export const pensionFollowUpDate="January 2, 2027";
export const pensionTypes = {
  "Albania": {
    "private": {
      "status": "taxable",
      "note": "Monthly private fund pensions and lump sums taken before the two-year period are taxable under income tax law.",
      "audit": "corroborated"
    },
    "government": {
      "status": "relief",
      "note": "Mandatory social-insurance benefits are excluded under Income Tax Law 29/2023, art. 11; civil-service supplements need separate classification.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "taxable",
      "note": "Article 158 applies income tax rules to employer-funded monthly pensions and lump sums taken before two years.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "Tax Administration — exempt mandatory social insurance income",
        "https://tatime.gov.al/te-ardhurat-e-perjashtuara/"
      ],
      [
        "Financial Supervisory Authority — private pension funds regulation",
        "https://amf.gov.al/pdf/ligje/Rregullore191%2Cdate01_11_2024.pdf#page=2"
      ],
      [
        "Law 76/2023, arts. 156–158 — reproduced legislative text",
        "https://jus.al/en/laws/1201-76-2023-per-fondet-e-pensionit-privat"
      ],
      [
        "Law 76/2023, arts. 75, 158",
        "https://amf.gov.al/pdf/ligje/ligjperfondetepensionitprivat-2023-09-21-76_1.pdf#page=70"
      ]
    ]
  },
  "Algeria": {
    "private": {
      "status": "taxable",
      "note": "IRG includes life annuities. Check the insured capital separately.",
      "audit": "corroborated"
    },
    "government": {
      "status": "taxable",
      "note": "Public pensions enter IRG after applicable deductions and pension relief.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "taxable",
      "note": "Employer pensions enter IRG. The payer applies the salary and pension rules.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "DGI — IRG, salaries and pensions",
        "https://www.mfdgi.gov.dz/fr/particuliers/irg-traitements-et-salaires"
      ],
      [
        "DGI — salaries and pensions (indexed; direct retrieval unavailable)",
        "https://mfdgi.gov.dz/particuliers/irg-traitements-salaires"
      ],
      [
        "Direct Tax Code, arts. 66–67 — reproduced legislative text",
        "https://www.a-tla.org/algeria/code-des-impots-directs-et-taxes-assimilees"
      ],
      [
        "DGI · IRG on pensions and life annuities · 1",
        "https://mfdgi.gov.dz/fr/particuliers/irg-traitements-et-salaires"
      ],
      [
        "DGI · IRG on pensions and life annuities · 2",
        "https://www.douane.gov.dz/IMG/pdf/f2020083_joradp_31_12_2020_fr.pdf#page=8"
      ]
    ]
  },
  "Andorra": {
    "private": {
      "status": "mixed",
      "note": "A participant’s payout is employment income less personal contributions that never reduced the tax base.",
      "audit": "corroborated"
    },
    "government": {
      "status": "mixed",
      "note": "CASS retirement pension is employment income; statutory reduction and personal exemption can eliminate tax.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "mixed",
      "note": "Employer retirement pension is employment income net of eligible previously taxed contributions.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "Government — CASS retirement pension ruling",
        "https://www.govern.ad/en/l/4191464?p_l_back_url=%2Fen%2Ftematiques%2Fimpostos-taxes-i-duana%2Fel-departament-respon%3Fstart%3D7&p_l_back_url_title=El+Departament+respon"
      ],
      [
        "Government — employment retirement pension ruling, IRPF art. 12",
        "https://www.govern.ad/ca/l/4192725"
      ],
      [
        "Government · pension plan participant payments",
        "https://www.govern.ad/es/l/4191316?p_l_back_url=%2Fes%2Ftematiques%2Fimpostos-taxes-i-duana%2Fel-departament-respon%3Fstart%3D6&p_l_back_url_title=El+Departament+respon"
      ]
    ]
  },
  "Angola": {
    "private": {
      "status": "mixed",
      "note": "Tax Benefits Code, Law 8/22 art. 23(2)–(3): payments from eligible pension and supplementary social-security schemes benefit from a 50% capital-application tax-rate reduction; refunds of beneficiaries’ own contributions are exempt. Other products require separate classification.",
      "audit": "corroborated"
    },
    "government": {
      "status": "relief",
      "note": "Compulsory social-security benefits paid by the National Social Security Institute are outside IRT (Code art. 2). Civil-service extras need review.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "mixed",
      "note": "Law 8/22 art. 23(2)–(3) reduces the capital-application tax rate by 50% on eligible pension/supplementary social-security scheme payments, including specified disability and survivor benefits; refunds of beneficiaries’ own contributions are exempt.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "IRT Code art. 2 — legislative text (non-government host)",
        "https://legislangola.ao/public/en/codigo-irt/artigo/2"
      ],
      [
        "Finance Ministry — IRT scope",
        "https://portaldocontribuinte.minfin.gov.ao/impostos-e-taxas/imposto-sobre-rendimentos-do-trabalho"
      ],
      [
        "Law 8/22 art. 23 — reproduced National Assembly legislation",
        "https://lex.ao/docs/assembleia-nacional/2022/lei-n-o-8-22-de-14-de-abril/"
      ]
    ]
  },
  "Argentina": {
    "private": {
      "status": "mixed",
      "note": "Private retirement-insurance benefits net of nondeductible contributions are fourth-category income when employment-derived (art. 82(d)).",
      "audit": "corroborated"
    },
    "government": {
      "status": "mixed",
      "note": "Employment-derived public retirement benefits are fourth-category income; special pension deductions can apply.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "mixed",
      "note": "Work-derived retirement benefits are fourth-category income under art. 82(c), with eligibility-based deductions.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "Income Tax Law, Decree 824/2019, art. 82",
        "https://www.argentina.gob.ar/normativa/nacional/decreto-824-2019-332890/actualizacion"
      ],
      [
        "ARCA — pension deduction for 2026, art. 30",
        "https://arca.gob.ar/gananciasYBienes/ganancias/personas-humanas-sucesiones-indivisas/deducciones/documentos/Deducciones-art-30-2025-Jubilados-HMG-2026.pdf#page=1"
      ]
    ]
  },
  "Armenia": {
    "private": {
      "status": "mixed",
      "note": "The voluntary pension component falls outside the ordinary exemption. The Code sets a 10% rate for covered payments.",
      "audit": "corroborated"
    },
    "government": {
      "status": "relief",
      "note": "State and mandatory funded pensions are excluded from taxable income, art. 147.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "mixed",
      "note": "Mandatory funded pensions are exempt. Pensions from voluntary employer contributions fall under the separate 10% rule.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "Tax Code, art. 147",
        "https://arlis.am/en/acts/229632"
      ],
      [
        "Tax Code — voluntary pension taxation",
        "https://www.arlis.am/en/acts/231892"
      ],
      [
        "Tax Code, arts. 147, 150 · 1",
        "https://www.arlis.am/hy/acts/219122/latest"
      ],
      [
        "Tax Code, arts. 147, 150 · 2",
        "https://www.arlis.am/hy/acts/121309/download/act#page=136"
      ]
    ]
  },
  "Australia": {
    "private": {
      "status": "mixed",
      "note": "From age 60, the taxed element of a standard super income stream is tax-free. Untaxed elements follow different rules.",
      "audit": "corroborated"
    },
    "government": {
      "status": "taxable",
      "note": "The Age Pension is taxable. Public-sector super depends on whether the fund taxed the benefit.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "mixed",
      "note": "From age 60, standard taxed super income streams are tax-free. Untaxed elements can attract tax and an offset.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "ATO — government payments and pensions",
        "https://www.ato.gov.au/individuals-and-families/income-deductions-offsets-and-records/income-you-must-declare/government-compensation-and-other-payments/government-payments-and-allowances"
      ],
      [
        "ATO — super pensions and annuities",
        "https://www.ato.gov.au/individuals-and-families/income-deductions-offsets-and-records/income-you-must-declare/superannuation-pensions-and-annuities"
      ],
      [
        "ATO — access to super",
        "https://www.ato.gov.au/Individuals/Jobs-and-employment-types/Working-as-an-employee/Leaving-the-workforce/Accessing-your-super-to-retire/"
      ],
      [
        "ATO · income streams and public benefits · 1",
        "https://www.ato.gov.au/tax-rates-and-codes/key-superannuation-rates-and-thresholds/super-income-stream-tax-tables"
      ],
      [
        "ATO · income streams and public benefits · 2",
        "https://www.ato.gov.au/individuals-and-families/income-deductions-offsets-and-records/income-you-must-declare/government-payments-and-allowances"
      ],
      [
        "ATO · income streams and public benefits · 3",
        "https://www.legislation.gov.au/C2004A05138/2026-05-21/2026-05-21/text/original/pdf/6#page=22"
      ],
      [
        "ATO · income streams and public benefits · 4",
        "https://www.servicesaustralia.gov.au/taxable-centrelink-payments?context=21811"
      ]
    ]
  },
  "Austria": {
    "private": {
      "status": "mixed",
      "note": "For ordinary employee-funded Pensionskasse benefits, 25% enters taxable income. Subsidized contributions have separate rules.",
      "audit": "corroborated"
    },
    "government": {
      "status": "taxable",
      "note": "Statutory social insurance pensions enter employment income. Supplementary insurance has separate rules.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "mixed",
      "note": "The employer-funded portion is fully taxable. Ordinarily, 25% of the employee-funded portion enters income.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "Finance Ministry — Das Steuerbuch 2026, pension funds",
        "https://www.bmf.gv.at/dam/jcr%3A436f8c01-38e0-41bf-b904-c0e62a862bf1/251117_Steuerbuch2026_DE_BF.pdf#page=68"
      ],
      [
        "Government — pension taxation",
        "https://www.oesterreich.gv.at/de/themen/arbeit_beruf_und_pension/pension/Seite.270221"
      ],
      [
        "EStG § 25 · pension funds and social insurance · 1",
        "https://www.bmf.gv.at/themen/finanzmarkt/altersvorsorge/pensionskassen.html"
      ],
      [
        "EStG § 25 · pension funds and social insurance · 2",
        "https://www.ris.bka.gv.at/NormDokument.wxe?Abfrage=Bundesnormen&Anlage=&Artikel=&FassungVom=2026-09-26&Gesetzesnummer=10004570&Paragraf=25&ShowPrintPreview=True&Uebergangsrecht="
      ]
    ]
  },
  "Azerbaijan": {
    "private": {
      "status": "taxable",
      "note": "Nonstate pension funds withhold income tax on pension payments.",
      "audit": "corroborated"
    },
    "government": {
      "status": "relief",
      "note": "Tax Code art. 102.1.4 exempts state pensions.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "taxable",
      "note": "An employer-funded nonstate pension does not receive the state pension exemption. The fund withholds tax.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "State Tax Service — Tax Code art. 102.1.4",
        "https://www.taxes.gov.az/uploads/2022/qeydiyyat/1-VM.pdf#page=139"
      ],
      [
        "State Tax Service — non-state pensions withholding (historical guidance; rate requires update)",
        "https://www.taxes.gov.az/uploads/2017/PV_new/en/omtv_4_en.pdf#page=1"
      ],
      [
        "State Tax Service · state and nonstate pensions · 1",
        "https://www.taxes.gov.az/az/page/suallar-ve-cavablar?page=6"
      ],
      [
        "State Tax Service · state and nonstate pensions · 2",
        "https://www.taxes.gov.az/uploads/2026/buklet/1_16.pdf#page=8"
      ]
    ]
  },
  "Bahamas": {
    "private": {
      "status": "exempt",
      "note": "No general personal income tax on ordinary pension receipts in the selected jurisdiction. Other taxes, source-country withholding and residence eligibility are separate.",
      "audit": "corroborated"
    },
    "government": {
      "status": "exempt",
      "note": "No general personal income tax on ordinary pension receipts in the selected jurisdiction. Other taxes, source-country withholding and residence eligibility are separate.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "exempt",
      "note": "No general personal income tax on ordinary pension receipts in the selected jurisdiction. Other taxes, source-country withholding and residence eligibility are separate.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "Department of Inland Revenue — no domestic personal income tax",
        "https://inlandrevenue.finance.gov.bs/wp-content/uploads/2024/07/MAP-GUIDANCE-DOCUMENT-Volume-3-01-07-24.pdf#page=6"
      ]
    ]
  },
  "Bahrain": {
    "private": {
      "status": "exempt",
      "note": "Bahrain has no personal income tax on private annuities.",
      "audit": "corroborated"
    },
    "government": {
      "status": "exempt",
      "note": "Bahrain has no personal income tax on public pensions.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "exempt",
      "note": "Bahrain has no personal income tax on employer pensions.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "U.S. State Department — Bahrain official investment climate assessment (2024)",
        "https://2021-2025.state.gov/reports/2024-investment-climate-statements/bahrain/"
      ],
      [
        "PwC — 2026 personal income tax status (secondary cross-check)",
        "https://taxsummaries.pwc.com/bahrain/individual/taxes-on-personal-income"
      ],
      [
        "Bahrain EDB · personal taxation",
        "https://www.bahrainedb.com/bahrain-pulse/your-essential-guide-top-10-investor-questions-for-expanding-into-bahrain"
      ]
    ]
  },
  "Bangladesh": {
    "private": {
      "status": "relief",
      "note": "The pension exemption requires payment from an approved pension fund.",
      "audit": "corroborated"
    },
    "government": {
      "status": "relief",
      "note": "Government pension is exempt, subject to statutory conditions.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "relief",
      "note": "The pension exemption covers approved pension funds. Gratuities and provident funds have separate rules.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "National Board of Revenue — Income Tax Act 2023, Sixth Schedule",
        "https://nbr.gov.bd/uploads/acts/Income_tax_act_2023.pdf#page=266"
      ],
      [
        "NBR — tax-expenditure pension exemption explanation",
        "https://nbr.gov.bd/uploads/publications/Tax_Expenditure_2021-2022_revised_31-12-2024.pdf#page=30"
      ]
    ]
  },
  "Barbados": {
    "private": {
      "status": "mixed",
      "note": "Pension income above the available personal allowance is taxable. Check the allowance for the payment year.",
      "audit": "corroborated"
    },
    "government": {
      "status": "mixed",
      "note": "Contributory pensioners can qualify for a higher allowance from income year 2025; additional income matters.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "mixed",
      "note": "Local and foreign pensions can enter taxable income above applicable allowances.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "Barbados Revenue Authority — pensions and tax",
        "https://bra.gov.bb/Popular-Topics/Employed-Retired-Persons/Pensions-Tax"
      ],
      [
        "BRA — updated filing thresholds",
        "https://www.bra.gov.bb/Popular-Topics/Employed-Retired-Persons/PIT"
      ],
      [
        "BRA · pensioner allowance and taxable excess · 1",
        "https://bra.gov.bb/News/Policy-Notes/Increase-in-Personal-Allowance-for"
      ],
      [
        "BRA · pensioner allowance and taxable excess · 2",
        "https://www.bra.gov.bb/Popular-Topics/Employed-Retired-Persons/Pensions-Tax"
      ]
    ]
  },
  "Belarus": {
    "private": {
      "status": "mixed",
      "note": "The exemption covers the statutory supplementary funded pension. A separate savings policy requires its own exemption.",
      "audit": "corroborated"
    },
    "government": {
      "status": "relief",
      "note": "Tax Code art. 208(3) exempts pensions under Belarusian or foreign legislation and specified civil-service benefits.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "relief",
      "note": "Statutory supplementary funded pensions are exempt. Employer sponsorship alone does not establish coverage.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "Tax Code art. 208 — reproduced legislative text",
        "https://avcd.by/book/statja-208-dohody-osvobozhdaemye-ot-podohodnogo-naloga-s-fizicheskih-lic/"
      ],
      [
        "Tax Ministry — retirement severance guidance",
        "https://nalog.gov.by/clarifications/comments/33513/"
      ],
      [
        "Consolidated Tax Code, art. 208(3) — reproduced legislative text",
        "https://www.alta.ru/tamdoc/09bl0071/"
      ],
      [
        "Tax Code art. 208(3) · additional funded pensions",
        "https://nalog.gov.by/clarifications/comments/15839/"
      ]
    ]
  },
  "Belgium": {
    "private": {
      "status": "mixed",
      "note": "Pension savings and long-term life insurance have separate anticipatory levies. Timing depends on the contract.",
      "audit": "corroborated"
    },
    "government": {
      "status": "taxable",
      "note": "Statutory pensions enter income tax; payroll withholding and pension relief affect tax.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "mixed",
      "note": "Lump-sum rates depend on age and payment conditions. Direct annuities face progressive income tax. Converting already-taxed net capital can trigger 30% tax on 3% of capital annually.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "Federal Pension Service — net pension computation",
        "https://www.sfpd.fgov.be/files/2911/paysagepensions.pdf#page=109"
      ],
      [
        "FPS Finance — tax guide, pension savings and group insurance",
        "https://finances.belgium.be/sites/default/files/Statistieken_SD/FM_MF_TS_StM/MF2021_V01_complet.pdf#page=55"
      ],
      [
        "FPS Finance — pension income return instructions",
        "https://finances.belgium.be/sites/default/files/downloads/111-explications-partie-1-rw-2024.pdf#page=47"
      ],
      [
        "FSMA / Wikifin — pension-savings taxation",
        "https://www.wikifin.be/fr/pension-et-preparation-de-la-retraite/epargne-pension/comment-votre-epargne-pension-est-elle-taxee"
      ],
      [
        "FSMA / Wikifin — long-term savings taxation",
        "https://www.wikifin.be/fr/impots-emploi-et-revenus/declaration-dimpots/reductions-fiscales/reduction-pour-lepargne-long-terme"
      ],
      [
        "FSMA — supplementary pensions and annuity conversion",
        "https://www.fsma.be/fr/comment-les-pensions-complementaires-sont-elles-imposees"
      ]
    ]
  },
  "Belize": {
    "private": {
      "status": "mixed",
      "note": "The past-service exemption requires a service link. An independently purchased domestic annuity lacks that basis for relief.",
      "audit": "corroborated"
    },
    "government": {
      "status": "relief",
      "note": "Government of Belize pensions for past service are exempt.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "relief",
      "note": "The exemption covers pensions paid by a Belize resident for past service.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "Income and Business Tax Act, cap. 55, pension exemption",
        "https://agm.gov.bz/uploads/laws/63976e6032352_Cap_55_Income_and_Business_Tax_Act.pdf#page=20"
      ],
      [
        "Income and Business Tax Act, cap. 55, § 5(1)(c) — pensions and annuities",
        "https://agm.gov.bz/uploads/laws/63976e6032352_Cap_55_Income_and_Business_Tax_Act.pdf#page=16"
      ]
    ]
  },
  "Bermuda": {
    "private": {
      "status": "exempt",
      "note": "No general personal income tax on ordinary pension receipts in the selected jurisdiction. Other taxes, source-country withholding and residence eligibility are separate.",
      "audit": "corroborated"
    },
    "government": {
      "status": "exempt",
      "note": "No general personal income tax on ordinary pension receipts in the selected jurisdiction. Other taxes, source-country withholding and residence eligibility are separate.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "exempt",
      "note": "No general personal income tax on ordinary pension receipts in the selected jurisdiction. Other taxes, source-country withholding and residence eligibility are separate.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "Government of Bermuda — personal income and payroll taxes",
        "https://www.gov.bm/articles/types-taxes-bermuda"
      ]
    ]
  },
  "Bolivia": {
    "private": {
      "status": "mixed",
      "note": "The exclusion covers retirement pensions. A separate investment return requires its own classification.",
      "audit": "corroborated"
    },
    "government": {
      "status": "relief",
      "note": "RC-IVA excludes retirement pensions and old-age benefits.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "relief",
      "note": "The exclusion covers retirement pensions. It does not automatically extend to severance.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "National Tax Service — consolidated Law 843 / RC-IVA decree",
        "https://www.impuestos.gob.bo/wp-content/uploads/2026/11/1.-LEY-N%C2%B0-843-10-26.pdf#page=84"
      ],
      [
        "National Tax Service — statutory pension benefits",
        "https://www.impuestos.gob.bo/wp-content/uploads/2026/06/LEY-N%C2%B0-843-05-26.pdf#page=77"
      ],
      [
        "Law 843 · RC-IVA exclusions",
        "https://sac.impuestos.gob.bo/formularios/pdf/1.-LEY%20N%C2%B0%20843-12-23.pdf#page=98"
      ]
    ]
  },
  "Bosnia and Herzegovina": {
    "private": {
      "status": "mixed",
      "note": "Federation relief applies when the beneficiary paid premiums to a local insurer from earnings already subject to tax and mandatory contributions.",
      "audit": "corroborated"
    },
    "government": {
      "status": "relief",
      "note": "The Federation excludes residents’ domestic and foreign pensions. Check the rules of the other entities separately.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "mixed",
      "note": "The Federation excludes residents’ pensions. Voluntary insurance has a separate premium-source test. Verify the entity of residence.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "Federation personal income tax law, pensions exclusion",
        "https://oilgas.fmeri.gov.ba/media/1109/fbih-law-on-personal-income-tax.pdf#page=3"
      ],
      [
        "Federation law — voluntary additional insurance capital",
        "https://oilgas.fmeri.gov.ba/media/1109/fbih-law-on-personal-income-tax.pdf#page=16"
      ],
      [
        "Brčko District income-tax law art. 6(b), consolidated through 5/2025 — reproduced legislation",
        "https://mail.paragraf.ba/propisi/brcko/zakon-o-porezu-na-dohodak.html"
      ],
      [
        "Federation · income tax law and implementing rules · 2",
        "https://oilgas.fmeri.gov.ba/media/1079/fbih-pravilnik-o-primjeni-zakona-o-porezu-na-dohodak.pdf#page=4"
      ]
    ]
  },
  "Botswana": {
    "private": {
      "status": "mixed",
      "note": "Section 19 exempts 50% of an approved fund pension or annuity. Separate personal contracts need separate review.",
      "audit": "corroborated"
    },
    "government": {
      "status": "mixed",
      "note": "Public employment pensions enter income. Section 19 relief depends on approved fund status.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "mixed",
      "note": "Section 19 exempts 50% of approved fund pensions. A provident-fund lump sum has separate rollover conditions.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "BURS — 2026 Income Tax Act, pension commutation exemptions",
        "https://burs.org.bw/index.php/tax/tax-laws-2026?download=954%3Aincome-tax-act-amendment-2026#page=102"
      ],
      [
        "BURS — Pensions Act exemptions",
        "https://burs.org.bw/index.php/tax/tax-laws-2026?download=954%3Aincome-tax-act-amendment-2026#page=101"
      ],
      [
        "BURS · 2026 Income Tax Act, § 19 · 1",
        "https://www.burs.org.bw/index.php/tax/tax-downloads?download=954%3Aincome-tax-act-amendment-2026#page=23"
      ],
      [
        "BURS · 2026 Income Tax Act, § 19 · 2",
        "https://burs.org.bw/index.php/tax/tax-laws-2026?download=954%3Aincome-tax-act-amendment-2026#page=26"
      ],
      [
        "BURS · 2026 Income Tax Act, § 19 · 3",
        "https://www.burs.org.bw/index.php/tax/tax-downloads?download=954%3Aincome-tax-act-amendment-2026#page=132"
      ]
    ]
  },
  "Brazil": {
    "private": {
      "status": "mixed",
      "note": "PGBL taxes the distribution. VGBL taxes only the gain. The selected tax regime determines collection.",
      "audit": "corroborated"
    },
    "government": {
      "status": "mixed",
      "note": "Public pensions are taxable above available exemptions, including the additional monthly allowance from age 65.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "mixed",
      "note": "Supplementary pensions follow the plan’s tax regime. Payments outside the exclusive regime enter the annual calculation.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "Receita Federal — 2026 income tax guide, PGBL/VGBL",
        "https://www.gov.br/receitafederal/pt-br/centrais-de-conteudo/publicacoes/perguntas-e-respostas/dirpf/p-r-irpf-2026-v1-00-2026-04-23.pdf#page=106"
      ],
      [
        "Receita Federal — age-65 exemption",
        "https://www.gov.br/receitafederal/pt-br/assuntos/meu-imposto-de-renda/preenchimento/isencao65"
      ],
      [
        "Receita Federal · pension tax bases · 1",
        "https://www.gov.br/receitafederal/pt-br/acesso-a-informacao/perguntas-frequentes/imposto-de-renda/dirpf/declaracao/pgvl-vgbl?trk=article-ssr-frontend-pulse_little-text-block"
      ],
      [
        "Receita Federal · pension tax bases · 2",
        "https://www.gov.br/receitafederal/pt-br/assuntos/meu-imposto-de-renda/preenchimento/manual-mir/rendimentos/rendimentos-do-capital"
      ]
    ]
  },
  "Brunei": {
    "private": {
      "status": "exempt",
      "note": "No general personal income tax on ordinary pension receipts in the selected jurisdiction. Other taxes, source-country withholding and residence eligibility are separate.",
      "audit": "corroborated"
    },
    "government": {
      "status": "exempt",
      "note": "No general personal income tax on ordinary pension receipts in the selected jurisdiction. Other taxes, source-country withholding and residence eligibility are separate.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "exempt",
      "note": "No general personal income tax on ordinary pension receipts in the selected jurisdiction. Other taxes, source-country withholding and residence eligibility are separate.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "Ministry of Finance — income tax imposed on companies only",
        "https://www.mofe.gov.bn/wp-content/uploads/2025/09/Income-Tax-Public-Ruling-for-payment-and-refund-of-Income-Tax-062017.pdf#page=4"
      ]
    ]
  },
  "Bulgaria": {
    "private": {
      "status": "relief",
      "note": "Supplementary voluntary insurance benefits are exempt once pension rights vest. Earlier withdrawals have separate rules.",
      "audit": "corroborated"
    },
    "government": {
      "status": "relief",
      "note": "Mandatory social insurance pensions are exempt.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "relief",
      "note": "Mandatory insurance pensions are exempt. Voluntary insurance benefits receive relief after pension rights vest.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "National Revenue Agency — pension/insurance exemption, art. 13",
        "https://nra.bg/wps/portal/nra/taxes/godishen-danak-varhu-dohdite/pensii"
      ],
      [
        "NRA · pension exemption, art. 13 · 2",
        "https://nra.bg/wps/wcm/connect/nra.bg25863/e0daae38-32b9-40b7-8c21-ff7feed98935/%D0%97%D0%94%D0%94%D0%A4%D0%9B%2B2026.pdf?CACHEID=ROOTWORKSPACE.Z18_PPGAHG8009LJC0QTR5C2HH30I6-e0daae38-32b9-40b7-8c21-ff7feed98935-pKnjB9A&MOD=AJPERES#page=6"
      ]
    ]
  },
  "Cambodia": {
    "private": {
      "status": "unknown",
      "note": "A personal annuity unrelated to employment falls outside salary tax. The cited rules do not settle tax on investment proceeds.",
      "audit": "unresolved"
    },
    "government": {
      "status": "unknown",
      "note": "Sub-Decree 59 establishes civil-service benefits. Circular 002 addresses worker benefits without settling civil-service pension tax.",
      "audit": "unresolved"
    },
    "occupational": {
      "status": "unknown",
      "note": "Circular 002 excludes workers’ social security benefits from salary and fringe-benefit tax. The current rule for a separate employer pension remains unconfirmed.",
      "audit": "unresolved"
    },
    "sources": [
      [
        "Cambodia NCDD — Sub-Decree 59 (1997), retirement of civil servants (official-hosted translation)",
        "https://library.ncdd.gov.kh/detail/7858/download"
      ],
      [
        "General Department of Taxation — Prakas 575 on salary tax (official register)",
        "https://www.tax.gov.kh/en/prakas"
      ],
      [
        "Royal Government social-protection framework § 5.2.1 (historical Circular 002)",
        "https://niph.org.kh/niph/uploads/library/pdf/PD089_SPPF_English_-_Final_Ver.pdf#page=66"
      ],
      [
        "Prakas 575 arts. 7–8 — secondary technical interpretation; full criteria unresolved",
        "https://kpmg.com/kh/en/insights/2024/11/technical-update.html"
      ],
      [
        "General Department of Taxation — Prakas 192 on taxation of trusts (Khmer text)",
        "https://www.tax.gov.kh/u6rhf7ogbi6/gdtstream/a47c5919-fdbb-400f-aa0a-e3ee39e78896"
      ],
      [
        "Prakas 192 trust taxation — secondary technical interpretation",
        "https://kpmg.com/kh/en/insights/2025/06/kpmg-technical-update.html"
      ],
      [
        "Prakas 575 arts. 6–8 and Circular 002 · 1",
        "https://data.opendevelopmentcambodia.net/en/dataset/b567d652-c11e-46b0-a628-975fb6a63bf9/resource/34da2c30-41de-48ee-bb47-87074eb904d3/download/p16.pdf"
      ],
      [
        "Prakas 575 arts. 6–8 and Circular 002 · 2",
        "https://www.tax.gov.kh/u6rhf7ogbi6/gdtstream/b222ee2a-62e2-4594-b8aa-933bdd43e0f1#page=185"
      ],
      [
        "Prakas 575 arts. 6–8 and Circular 002 · 3",
        "https://cdc-crdb.gov.kh/en/twg-jmi/sector_strategy/National_Social_Protection_Policy_en.pdf#page=66"
      ]
    ]
  },
  "Canada": {
    "private": {
      "status": "taxable",
      "note": "Annuities and RRIF/registered plan payments reportable by default; tax-free savings products differ.",
      "audit": "corroborated"
    },
    "government": {
      "status": "taxable",
      "note": "CPP/QPP, OAS and civil-service pension amounts taxable by default; applicable credits and recovery rules apply.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "taxable",
      "note": "Registered pension plan, PRPP and employer superannuation income is reportable; splitting/credits may apply.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "CRA — other pensions and superannuation",
        "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/personal-income/line-11500-other-pensions-superannuation.html"
      ],
      [
        "CRA — CPP, QPP, OAS and pensions",
        "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/personal-income/pension-savings-plans-income.html"
      ]
    ]
  },
  "Cayman Islands": {
    "private": {
      "status": "exempt",
      "note": "No general personal income tax on ordinary pension receipts in the selected jurisdiction. Other taxes, source-country withholding and residence eligibility are separate.",
      "audit": "corroborated"
    },
    "government": {
      "status": "exempt",
      "note": "No general personal income tax on ordinary pension receipts in the selected jurisdiction. Other taxes, source-country withholding and residence eligibility are separate.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "exempt",
      "note": "No general personal income tax on ordinary pension receipts in the selected jurisdiction. Other taxes, source-country withholding and residence eligibility are separate.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "Cayman Islands Government — no direct personal income taxes",
        "https://gov.ky/web/govky/finance-economy"
      ]
    ]
  },
  "Chile": {
    "private": {
      "status": "mixed",
      "note": "Voluntary pension savings APV withdrawals follow regime and timing; retirement annuities can enter income tax.",
      "audit": "corroborated"
    },
    "government": {
      "status": "taxable",
      "note": "Domestic retirement pensions taxable under second-category tax subject to thresholds.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "taxable",
      "note": "Employer-linked pension payments can enter second-category tax; APV early withdrawal rules differ.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "SII — voluntary retirement savings withdrawals",
        "https://www.sii.cl/preguntas_frecuentes/declaracion_renta/001_140_1650.htm"
      ],
      [
        "SII — retirement pension tax",
        "https://www.sii.cl/preguntas_frecuentes/declaracion_renta/001_140_1153.htm"
      ]
    ]
  },
  "China": {
    "private": {
      "status": "taxable",
      "note": "Qualified individual pension withdrawals are separately taxed at 3% (national personal pension scheme).",
      "audit": "corroborated"
    },
    "government": {
      "status": "relief",
      "note": "Retirement pay/basic pensions granted under uniform state rules are exempt, Income Tax Law art. 4(7).",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "taxable",
      "note": "Enterprise and occupational annuity payouts at retirement are taxed separately as wage income, with payment-specific computation.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "State Tax Administration — individual pension policy",
        "https://fgk.chinatax.gov.cn/zcfgk/c102416/c5237110/content.html"
      ],
      [
        "Individual Income Tax Law art. 4",
        "https://12366.chinatax.gov.cn/bzds/066/066-2-3.html"
      ],
      [
        "State Tax Administration — enterprise/occupational annuities",
        "https://www.chinatax.gov.cn/chinatax/n810356/n3255681/c4579277/content.html"
      ]
    ]
  },
  "Colombia": {
    "private": {
      "status": "mixed",
      "note": "Voluntary savings retain relief after the required holding period or for an authorized withdrawal. Check contribution dates.",
      "audit": "corroborated"
    },
    "government": {
      "status": "mixed",
      "note": "For covered pensions, only the monthly amount above 1,000 UVT enters taxable pension income.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "mixed",
      "note": "The monthly 1,000 UVT exemption applies to covered pensions. Voluntary plan withdrawals have separate conditions.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "DIAN — pension exemption return instructions",
        "https://www.dian.gov.co/normatividad/Normatividad/Resoluci%C3%B3n%20000120%20de%2031-07-2024.pdf"
      ],
      [
        "Law 1607/2012 — voluntary pension funds, art. 126-1",
        "https://normograma.dian.gov.co/dian/compilacion/docs/ley_1607_2012.htm"
      ],
      [
        "DIAN · Tax Statute arts. 126-1, 206(5) · 1",
        "https://www.dian.gov.co/normatividad/Publicaciones-Juridicas/BoletinesTributarios/11-Noviembre-2021.pdf#page=9"
      ],
      [
        "DIAN · Tax Statute arts. 126-1, 206(5) · 2",
        "https://normograma.dian.gov.co/dian/compilacion/docs/ley_0100_1993.htm"
      ]
    ]
  },
  "Costa Rica": {
    "private": {
      "status": "mixed",
      "note": "Early withdrawals can require repayment of tax incentives. Age and contribution history determine the amount.",
      "audit": "corroborated"
    },
    "government": {
      "status": "taxable",
      "note": "Basic contributory pension (first pillar) taxed under Income Tax Law art. 32(ch), subject to thresholds.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "relief",
      "note": "Benefits from the mandatory supplementary pension regime (ROPC, second pillar) are exempt from all taxes under the implementing regulation.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "Official legislation database — pension pillars, Income Tax Regulation",
        "https://sinalevi.go.cr/ResultadosNormativa/Informacion?param1=95992&param2=-1&param3=1&param4="
      ],
      [
        "Official Gazette — regulation, pension pillar tax treatment",
        "https://www.imprentanacional.go.cr/pub/2021/12/17/ALCA257_17_12_2021.pdf#page=50"
      ],
      [
        "Voluntary pensions · Law 7983, art. 73 · 1",
        "https://www.pgrweb.go.cr/DOCS/NORMAS/1/VIGENTE/CIR/2000-2009/2005-2009/2008/F8C4/BD84F.HTML"
      ],
      [
        "Voluntary pensions · Law 7983, art. 73 · 2",
        "https://www.pgrweb.go.cr/DOCS/NORMAS/1/VIGENTE/S/2020-2029/2025-2029/2025/19C97/17B2A2.HTML"
      ]
    ]
  },
  "Cyprus": {
    "private": {
      "status": "mixed",
      "note": "Retirement lump sums and life policy capital repayments receive exemptions. A periodic annuity requires separate review.",
      "audit": "corroborated"
    },
    "government": {
      "status": "mixed",
      "note": "Ordinary pensions enter income. A widow’s pension can use the separate assessment option.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "mixed",
      "note": "Periodic employer pensions enter income. Retirement lump sums follow separate exemption rules.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "Tax Department — 2025 individual tax return guide, pensions and approved funds",
        "https://www.gov.cy/media/sites/167/2026/06/Guide-for-completion-of-tax-return-2025.pdf"
      ],
      [
        "CyLaw — Income Tax Law 118(I)/2002, § 8, exemptions",
        "https://cylaw.org/nomoi/enop/ind/2002_1_118/section-sc83db2317-eab7-158b-ebde-c33b848e8709-ai7d280d62-8ce6-33fa-235a-819ed81e87ab.html"
      ],
      [
        "Tax Department · pension returns and lump sums · 1",
        "https://www.mfa.gov.cy/mfa/consulate/consulate_thessaloniki.nsf/All/EF2A0ACB8F0BB3CFC22577340021DAE9/%24file/Handbook%20of%20Overseas%20Cypriots%20%281%29.pdf#page=26"
      ],
      [
        "Tax Department · pension returns and lump sums · 2",
        "https://www.gov.cy/mof-tax/documents/syntaxeis-giratos-chireias-agnooymenon-exoterikoy/"
      ]
    ]
  },
  "Czech Republic": {
    "private": {
      "status": "mixed",
      "note": "The exemption covers specified lifetime or ten-year retirement pensions. Surrender and short-term payments have separate rules.",
      "audit": "corroborated"
    },
    "government": {
      "status": "mixed",
      "note": "Regular statutory pension is exempt up to 36 times the applicable monthly minimum wage; excess is reportable.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "mixed",
      "note": "Check benefit form and duration. A covered lifetime or ten-year pension differs from a lump sum or surrender.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "Financial Administration — pension exemptions",
        "https://financnisprava.gov.cz/cs/dane/dane/dan-z-prijmu/fyzicke-osoby/ostatni"
      ],
      [
        "Czech Social Security Administration — 2026 retirement guide",
        "https://www.cssz.cz/documents/20143/1045831/2026_P%C5%99%C3%ADru%C4%8Dka%20budouc%C3%ADho%20d%C5%AFchodce%20%282026%29_web.pdf/fb6f23b0-fdbd-4373-9a01-9d890865cfb9"
      ]
    ]
  },
  "Denmark": {
    "private": {
      "status": "mixed",
      "note": "Aldersopsparing payout is tax-free, while deductible ratepension/lifetime annuities taxable by default.",
      "audit": "corroborated"
    },
    "government": {
      "status": "taxable",
      "note": "Public pensions subject by default to income tax and allowances.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "taxable",
      "note": "Periodic employer pension and deductible fixed-term arrangements taxable by default; nondeducted contributions and special lump sums differ.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "Danish Tax Agency — tax-free aldersopsparing",
        "https://skat.dk/borger/pension-og-efterloen/aldersopsparing-og-aldersforsikring"
      ],
      [
        "Danish Tax Agency — periodic pension payments",
        "https://info.skat.dk/data.aspx?chk=221020&oid=2048251"
      ]
    ]
  },
  "Dominican Republic": {
    "private": {
      "status": "mixed",
      "note": "For an individual account converted to a life annuity under Law 87-01, withholding applies above five minimum wages. A separate policy requires its own exemption.",
      "audit": "corroborated"
    },
    "government": {
      "status": "relief",
      "note": "State-awarded pensions receive the exemption described by DGII.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "mixed",
      "note": "The statutory pension exemption has a five-minimum-wage threshold. DGII requires withholding above it.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "DGII — ruling on government pensions",
        "https://dgii.gov.do/legislacion/consultas/Consultas%20Tecnicas%202024/Septiembre/Consulta%203-Retenci%C3%B3n%20ISR%20pensi%C3%B3n%20otorgada%20por%20el%20estado.pdf#page=1"
      ],
      [
        "Superintendency of Pensions — pension exemption",
        "https://sipen.gob.do/index.php/noticias/las-pensiones-son-inembargables-y-exentas-de-impuestos"
      ],
      [
        "Law 87-01 art. 15 · DGII pension withholding · 1",
        "https://www.dgii.gov.do/legislacion/leyesTributarias/Documents/Leyes%20de%20Instituciones%20y%20Fondos%20de%20Terceros/87-01.pdf#page=10"
      ],
      [
        "Law 87-01 art. 15 · DGII pension withholding · 2",
        "https://ayuda.dgii.gov.do/conversations/impuesto-sobre-la-renta-isr/ca3161-los-pensionados-se-encuentran-sujetos-a-la-retencin-del-impuesto-sobre-la-renta-isr/5f3c175d8cd858ce87998b6d?commentId=5f3c180e8cd858ce87b48e03"
      ],
      [
        "Law 87-01 art. 15 · DGII pension withholding · 3",
        "https://www.dgii.gov.do/legislacion/leyesTributarias/Documents/Leyes%20de%20Instituciones%20y%20Fondos%20de%20Terceros/87-01.pdf#page=27"
      ]
    ]
  },
  "Ecuador": {
    "private": {
      "status": "mixed",
      "note": "For a fixed-term or life annuity bought from a credit institution or private person, deduct the calculated return of purchase capital. The balance enters income.",
      "audit": "corroborated"
    },
    "government": {
      "status": "relief",
      "note": "IESS, armed forces and police social-security retirement benefits exempt.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "relief",
      "note": "Employer retirement pensions payable under the Labor Code are exempt under LRTI art. 9(7), corroborated by the SRI 2025 Tax Expenditure Manual (October 2026). Separate complementary-fund payouts require their own analysis.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "SRI — LRTI art. 9(16), insurance indemnities (2023 consolidated text; check current amendments)",
        "https://www.sri.gob.ec/o/sri-portlet-biblioteca-alfresco-internet/descargar/d5dd15bb-7b8e-4245-a709-840045a90e9f/LRTI_27122023.pdf"
      ],
      [
        "SRI — social benefit exemptions, art. 22",
        "https://www.sri.gob.ec/o/sri-portlet-biblioteca-alfresco-internet/descargar/a6bc15a8-d663-45f6-ad47-d26660633b53/Art.%2B9%2BExenciones.pdf#page=14"
      ],
      [
        "SRI — employer retirement pension exemption",
        "https://www.sri.gob.ec/o/sri-portlet-biblioteca-alfresco-internet/descargar/73cd2edb-c8a6-4f76-ba64-5836204f3423/Manual%20de%20Gasto%20Tributario%202024_V1.pdf"
      ],
      [
        "SRI — Article 9 exemptions and regulation art. 22",
        "https://www.sri.gob.ec/o/sri-portlet-biblioteca-alfresco-internet/descargar/a6bc15a8-d663-45f6-ad47-d26660633b53/Art.%2B9%2BExenciones.pdf#page=2"
      ],
      [
        "LRTI art. 9(7) — 2026 consolidated text, TCE-hosted",
        "https://www.tce.gob.ec/wp-content/uploads/2026/05/Ley-de-Regimen-Tributario-Interno.pdf#page=9"
      ],
      [
        "SRI — 2025 Tax Expenditure Manual, p. 47 (October 2026)",
        "https://www.sri.gob.ec/o/sri-portlet-biblioteca-alfresco-internet/descargar/c7f9e295-50bf-4593-96b5-b293c9ec5a9e/Manual%20de%20Gasto%20Tributario%202025.pdf#page=47"
      ],
      [
        "LRTI art. 15 · term and life annuities",
        "https://www.tce.gob.ec/wp-content/uploads/2026/05/Ley-de-Regimen-Tributario-Interno.pdf#page=39"
      ]
    ]
  },
  "Egypt": {
    "private": {
      "status": "mixed",
      "note": "Article 12 excludes pensions. A purchased investment annuity must fall within that category to use this exclusion.",
      "audit": "corroborated"
    },
    "government": {
      "status": "relief",
      "note": "Article 12 excludes pension payments from salary tax.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "relief",
      "note": "Article 12 excludes pensions and end-of-service bonuses. Regular wages remain separate.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "Egyptian Tax Authority — Income Tax Law No. 91 of 2005, art. 12",
        "https://eta.gov.eg/sites/default/files/2024-03/law_no.91-2005.pdf"
      ],
      [
        "Income Tax Law 91/2005 art. 12 — reproduced English translation (indexed)",
        "https://www.a-tla.org/sites/default/files/2026-04/Egypt%20-%20Law%20No.%2091-2005%20Income%20Tax%20Law%20ENGLISH.pdf#page=14"
      ],
      [
        "Income Tax Law 91/2005, art. 12",
        "https://media.mof.gov.eg/mof-prd/412_0af44f1f6a.pdf?response-content-disposition=attachment%3B+filename%3D%22412.pdf%22%3B+filename%2A%3DUTF-8%27%27412.pdf#page=6"
      ]
    ]
  },
  "El Salvador": {
    "private": {
      "status": "mixed",
      "note": "Retirement pensions are excluded. For a purchased life annuity, regulation 25 taxes the legal interest on the purchase price and treats the rest as returned capital.",
      "audit": "corroborated"
    },
    "government": {
      "status": "mixed",
      "note": "Statutory retirement benefits and eligible retirement payments are subject to specific non-taxable-income provisions; confirm plan.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "mixed",
      "note": "Pension payments are excluded. Voluntary retirement bonuses have a separate service-based cap.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "Income Tax Law — art. 4 non-taxable income",
        "https://transparencia.mh.gob.sv/downloads/pdf/DC5101_19_Ley_de_Impuesto_sobre_la_Renta.pdf#page=5"
      ],
      [
        "Legislative Assembly — Integral Pension System Law",
        "https://www.asamblea.gob.sv/leyes-y-decretos/view/5340"
      ],
      [
        "Income Tax Law art. 4 and regulation art. 25 · 2",
        "https://transparencia.mh.gob.sv/downloads/pdf/DC5857_Reglamento_de_la_ley_de_Impuesto_sobre_la_renta.pdf#page=9"
      ]
    ]
  },
  "Estonia": {
    "private": {
      "status": "mixed",
      "note": "Age, plan entry date and duration determine relief. Eligible short payouts face 10% tax. Long-term payments can be exempt.",
      "audit": "corroborated"
    },
    "government": {
      "status": "mixed",
      "note": "First-pillar pension is reportable; pension-age basic exemption can reduce local tax to zero.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "mixed",
      "note": "Second-pillar funded pensions may receive tax-free or preferential treatment depending on payout and age.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "Estonian Tax and Customs Board — pension and insurance indemnities",
        "https://www.emta.ee/en/private-client/taxes-and-payment/taxable-income/pension-and-insurance-indemnities"
      ],
      [
        "ETCB — rates and pension-age exemption",
        "https://emta.ee/en/private-client/taxes-and-payment/declaration-income/tax-rates"
      ]
    ]
  },
  "Fiji": {
    "private": {
      "status": "relief",
      "note": "FNPF and approved fund pensions are exempt. Confirm approval for a private fund.",
      "audit": "corroborated"
    },
    "government": {
      "status": "relief",
      "note": "Fiji Government pensions are exempt.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "relief",
      "note": "FNPF and CEO-approved fund pensions are exempt; other employer payouts must be classified.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "FRCS — pension income exemptions",
        "https://frcs.org.fj/our-services/taxation-section/individuals/deductions-and-offsets/exemptions/"
      ]
    ]
  },
  "Finland": {
    "private": {
      "status": "mixed",
      "note": "Voluntary personal pension insurance income can be earned or capital income depending on contribution year; 2027 changes affect future contributions.",
      "audit": "corroborated"
    },
    "government": {
      "status": "taxable",
      "note": "Public pensions taxed as earned income with pension deductions.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "taxable",
      "note": "Employment-related pension income taxed by default as earned income; plan-specific exceptions apply.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "Finnish Tax Administration — voluntary individual pension insurance",
        "https://www.vero.fi/en/individuals/tax-cards-and-tax-returns/tax_card/pension/voluntary-pension-insurance-policy/"
      ],
      [
        "Vero — pension income tax",
        "https://www.vero.fi/en/individuals/tax-cards-and-tax-returns/income/earned-income/tax-rates-on-pay-pensions-and-benefits"
      ]
    ]
  },
  "France": {
    "private": {
      "status": "mixed",
      "note": "PER tax depends on earlier deductions and payout form. For an annuity from undeducted payments, age determines the taxable share.",
      "audit": "corroborated"
    },
    "government": {
      "status": "taxable",
      "note": "Statutory and civil-service retirement pensions taxable by default; allowances and exemptions apply.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "taxable",
      "note": "Base/supplementary employer pensions taxable; PER and capital payout treatment may vary.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "BOFiP — PER retirement savings taxation",
        "https://bofip.impots.gouv.fr/bofip/374-PGP.html/identifiant%3DBOI-RSA-PENS-10-20-20-20260810"
      ],
      [
        "Service Public — declaring retirement pensions",
        "https://www.service-public.gouv.fr/particuliers/vosdroits/F415"
      ],
      [
        "Service Public · individual PER distributions · 1",
        "https://www.service-public.gouv.fr/particuliers/vosdroits/F34982?code=SIDDOE"
      ],
      [
        "Service Public · individual PER distributions · 2",
        "https://www.service-public.gouv.fr/particuliers/vosdroits/F34982?tblci=GiA3Tx00znPqe5oxNX-qbe8UNiSEgNapZf9_cWdOLytauyDp6Wgojc3GqY3Joq-8ATDEll8"
      ]
    ]
  },
  "Georgia": {
    "private": {
      "status": "mixed",
      "note": "Tax Code art. 82(1)(b⁴) exempts eligible voluntary private-pension benefits and scheduled withdrawals or annuities on retirement or disability. Early withdrawals outside statutory conditions and certain lump sums, including previously privileged contributions, can be taxable; standalone products differ.",
      "audit": "corroborated"
    },
    "government": {
      "status": "relief",
      "note": "State pensions and state compensation are exempt.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "relief",
      "note": "Tax Code art. 82(1)(b³) exempts eligible statutory funded-pension contributions, accrued benefits and payout assets under Funded Pension Law arts. 32–34(3). Excess or erroneous contributions, specified scheme withdrawals and permanent departure can be taxable. Voluntary private schemes follow art. 82(1)(b⁴).",
      "audit": "corroborated"
    },
    "sources": [
      [
        "Tax Code of Georgia, art. 82 (current published version)",
        "https://matsne.gov.ge/en/document/view/1043717?publication=234"
      ],
      [
        "Tax Code — private plan contribution exemption",
        "https://www.matsne.gov.ge/en/document/view/1043717?publication=202"
      ]
    ]
  },
  "Germany": {
    "private": {
      "status": "mixed",
      "note": "For an ordinary private life annuity, the starting age sets the taxable earnings share. Subsidized products follow separate rules.",
      "audit": "corroborated"
    },
    "government": {
      "status": "taxable",
      "note": "Statutory pension taxable portion depends on start year; civil-service pensions subject to income tax with applicable allowances.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "mixed",
      "note": "Occupational pension taxation depends on underlying contribution and plan type; pension income commonly taxable.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "German Income Tax Act, § 22 — pension and retirement plan income",
        "https://www.gesetze-im-internet.de/estg/__22.html"
      ],
      [
        "Federal Finance Ministry — private and occupational retirement income",
        "https://www.bundesfinanzministerium.de/Content/DE/Downloads/Broschueren_Bestellservice/wie-alterseinkuenfte-besteuert-werden.pdf?__blob=publicationFile&v=12#page=8"
      ],
      [
        "BMF — statutory pension tax",
        "https://www.bundesfinanzministerium.de/Content/DE/Standardartikel/Themen/Steuern/Steuerliche_Themengebiete/Rentenbesteuerung/2021-04-28-Rentenbesteuerung-Eine-Frage-der-Gerechtigkeit.html"
      ]
    ]
  },
  "Greece": {
    "private": {
      "status": "mixed",
      "note": "For a self-funded individual insurance contract within the AADE guidance, taxable income is the excess yield on reserves.",
      "audit": "corroborated"
    },
    "government": {
      "status": "taxable",
      "note": "Ordinary pensions enter the employment/pension income schedule; disability and other exemptions may apply.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "mixed",
      "note": "Group pension insurance has separate tax rules. Benefit form and participation period affect tax.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "AADE — income categories and pensions, ITC art. 14",
        "https://www.aade.gr/en/greeks-abroad-non-residents/income-taxation/income-categories-and-income-taxation-greece"
      ],
      [
        "AADE · individual insurance and group pension taxation · 1",
        "https://www.aade.gr/sites/default/files/2020-02/%CE%B11025.pdf#page=7"
      ],
      [
        "AADE · individual insurance and group pension taxation · 2",
        "https://www.aade.gr/sites/default/files/2024-01/o_3003_2023.pdf#page=6"
      ]
    ]
  },
  "Guatemala": {
    "private": {
      "status": "mixed",
      "note": "Life and term annuities from invested capital enter capital income. Employment pensions have a separate exclusion.",
      "audit": "corroborated"
    },
    "government": {
      "status": "relief",
      "note": "Pensions and survivor payments for domestic public employment fall outside taxable income.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "relief",
      "note": "Pensions and survivor payments from domestic employment are excluded. Separate investment annuities remain distinct.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "SAT — Regulation 213-2013, pension rules",
        "https://portal.sat.gob.gt/portal/descarga/1899/legislacion-tributaria/18250/acuerdo-gubernativo-numero-213-2013-reglamento-del-libro-i-de-la-ley-de-actualizacion-tributaria-decreto-numero-10-2012-del-congreso-de-la-republica-de-guatemala-que-establece-el-impuesto-sobre-la-r.pdf#page=30"
      ],
      [
        "Congress — Decree 10-2012",
        "https://www.congreso.gob.gt/assets/uploads/info_legislativo/decretos/2012/010-2012.pdf#page=2"
      ],
      [
        "Congress — Decree 10-2012, art. 84",
        "https://www.congreso.gob.gt/assets/uploads/info_legislativo/decretos/2012/010-2012.pdf"
      ],
      [
        "Current art. 84 — consolidated statutory reproduction",
        "https://abo.gt/ley-de-actualizacion-tributaria/articulo/84"
      ],
      [
        "Decree 10-2012, art. 84 · Regulation 213-2013 · 1",
        "https://www.congreso.gob.gt/assets/uploads/info_legislativo/decretos/2012/010-2012.pdf#page=12"
      ]
    ]
  },
  "Guernsey": {
    "private": {
      "status": "mixed",
      "note": "The annual tax-free lump-sum limit for approved schemes is £203,000 from 2026. Periodic payments are separate.",
      "audit": "corroborated"
    },
    "government": {
      "status": "taxable",
      "note": "The States pension counts toward taxable income. Personal allowances can eliminate tax.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "mixed",
      "note": "Approved schemes share the £203,000 annual lump-sum limit. Regular pension income remains assessable.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "States of Deliberation — 2026 budget, pension lump-sum limit",
        "https://statesvoting-records.gov.gg/Propositions/Details/2413"
      ],
      [
        "Policy & Resources Committee — 2026 parliamentary answer on taxable pensions",
        "https://parliament.gg/parliamentary-business/assets/questions/2026-17#page=1"
      ],
      [
        "States · 2026 pension limit and income base · 3",
        "https://parliament.gg/parliamentary-business/assets/propositions/P2025-121#page=43"
      ]
    ]
  },
  "Guyana": {
    "private": {
      "status": "mixed",
      "note": "The exclusion covers annuities paid from superannuation funds. Check a separate purchased annuity independently.",
      "audit": "corroborated"
    },
    "government": {
      "status": "relief",
      "note": "Government employee pensions and gratuities in place of those pensions are exempt.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "mixed",
      "note": "Annuities from superannuation funds are exempt. Direct employer payments require separate classification.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "GRA — Income Tax Act, revised September 2026, exemption",
        "https://gra.gov.gy/storage/2026/11/Income-Tax-Act-Revised-September-25-2026.pdf#page=32"
      ],
      [
        "GRA — Income Tax Act, gross income",
        "https://www.gra.gov.gy/storage/2026/04/Income-Tax-Act-Revised-April-1-2026.pdf#page=27"
      ]
    ]
  },
  "Honduras": {
    "private": {
      "status": "relief",
      "note": "SAR excludes insurance policy benefits and retirement pensions. Check separate investments independently.",
      "audit": "corroborated"
    },
    "government": {
      "status": "relief",
      "note": "Retirement and survivor pensions are excluded.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "relief",
      "note": "The exclusion covers retirement pensions. Classify separate employer termination pay independently.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "SAR — individual income tax instructions, Form 102",
        "https://www.sar.gob.hn/download/ayuda-declaracion-jurada-impuesto-sobre-la-renta-102/"
      ],
      [
        "SAR · individual income exclusions · 1",
        "https://www.sar.gob.hn/wp-content/uploads/2026/02/Ayuda-Impuesto-Sobre-la-Renta-Persona-Natural-Codigo-102.pdf#page=6"
      ],
      [
        "SAR · individual income exclusions · 2",
        "https://www.sar.gob.hn/wp-content/uploads/2026/02/Ayuda-Impuesto-Sobre-la-Renta-Persona-Natural-Codigo-102-1.pdf#page=34"
      ]
    ]
  },
  "Hong Kong": {
    "private": {
      "status": "mixed",
      "note": "Hong Kong taxes locally sourced pensions. IRD guidance on former employers does not establish the tax on a personally purchased annuity.",
      "audit": "provisional"
    },
    "government": {
      "status": "taxable",
      "note": "Hong Kong pension from past employment can be subject to salaries tax; specific exclusions apply.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "mixed",
      "note": "Eligible MPF and recognized scheme withdrawals have exemptions; voluntary/employer contributions and withdrawal grounds affect treatment.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "IRD — salaries-tax return guide",
        "https://www.ird.gov.hk/eng/pdf/bir60_st_e.pdf#page=8"
      ],
      [
        "IRD — MPF and recognized occupational schemes",
        "https://www.ird.gov.hk/eng/pdf/esem_er_mpfe.pdf#page=1"
      ],
      [
        "IRD · salaries tax, Hong Kong source · 1",
        "https://www.ird.gov.hk/eng/pdf/2026/BriefGuide20252026.pdf#page=13"
      ],
      [
        "IRD · salaries tax, Hong Kong source · 2",
        "https://www.ird.gov.hk/eng/pdf/bir60_st_e.pdf#page=1"
      ],
      [
        "IRD · salaries tax, Hong Kong source · 3",
        "https://www.ia.org.hk/tc/infocenter/files/Tips_on_Purchasing_Annuity_Products_Chinese.pdf#page=6"
      ]
    ]
  },
  "Hungary": {
    "private": {
      "status": "mixed",
      "note": "Tax-exempt pension payments differ from voluntary fund distributions classified as other income.",
      "audit": "corroborated"
    },
    "government": {
      "status": "relief",
      "note": "Statutory retirement pension income is exempt.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "mixed",
      "note": "The fund must pay a pension meeting the statutory exemption. Other distributions can enter taxable income.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "NAV — tax-exempt income FAQ",
        "https://nav.gov.hu/ado/szja/gyakori-kerdesek-es-valaszok-az-szja-bevallasrol/adomentes-illetve-a-jovedelembe-be-nem-szamito-bevetelek"
      ],
      [
        "NAV — voluntary pension fund non-exempt payouts (historical instructions)",
        "https://nav.gov.hu/pfile/file?path=%2Fnyomtatvanyok%2Fletoltesek%2Fnyomtatvanykitolto_programok%2Fnyomtatvanykitolto_programok_nav%2F19SZJA%2F19SZJA_kitoltesi_utmutato.pdf#page=40"
      ],
      [
        "NAV · pension and voluntary fund income · 2",
        "https://nav.gov.hu/pfile/file?path=%2Fado%2Fszja%2Fgyakori-kerdesek-es-valaszok-a-2025.-evi-szja-bevallasrol#page=29"
      ]
    ]
  },
  "Iceland": {
    "private": {
      "status": "taxable",
      "note": "Private pension fund withdrawals enter income subject to national and municipal tax.",
      "audit": "corroborated"
    },
    "government": {
      "status": "taxable",
      "note": "Old-age and government retirement pension income is taxable.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "taxable",
      "note": "Employment-related pension income is taxable at ordinary state/municipal income tax rates, subject to allowances.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "Skatturinn — taxable income",
        "https://www.skatturinn.is/english/individuals/taxable-income/nr/1026"
      ],
      [
        "Government of Iceland — payments to individuals and tax rules (indexed; direct retrieval unavailable)",
        "https://island.is/en/payments-to-individuals-and-tax-rules"
      ],
      [
        "Pension Fund for State Employees — taxation of retirement benefits and pension payments",
        "https://www.lsr.is/en/pensions/division-a/taxation/"
      ],
      [
        "Income Tax Act art. 7 and Skatturinn · 1",
        "https://www.skatturinn.is/einstaklingar/tekjur-og-fradraettir/adrar-tekjur/nr/35"
      ],
      [
        "Income Tax Act art. 7 and Skatturinn · 2",
        "https://island.is/en/tax-on-wages-and-pensions"
      ],
      [
        "Income Tax Act art. 7 and Skatturinn · 3",
        "https://www.althingi.is/lagas/nuna/2003090.html#G7"
      ]
    ]
  },
  "India": {
    "private": {
      "status": "mixed",
      "note": "NPS pension or annuity income is taxable. Up to 60% of the corpus can be exempt at closure.",
      "audit": "corroborated"
    },
    "government": {
      "status": "mixed",
      "note": "Regular government pensions are taxable. Covered government commutations are exempt.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "mixed",
      "note": "Periodic pensions are taxable. For private commutations, the exemption is one-third of full value with gratuity and one-half without.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "Income Tax Department — income from pension",
        "https://www.incometaxindia.gov.in/en/income-from-pension"
      ],
      [
        "Income Tax Department — retirement benefits guide",
        "https://wmstatic-prd.incometaxindia.gov.in/documents/20117/42998/Taxability-of-Retirement-Benefits_2026-01-21_01-10-42_0987e0_en.pdf/b4665c5f-bda3-d756-8f54-3cdd918aa89f?t=1774017110459&version=1.0#page=2"
      ],
      [
        "Income Tax Department · pensions and NPS · 2",
        "https://www.incometaxindia.gov.in/income-from-salary"
      ]
    ]
  },
  "Indonesia": {
    "private": {
      "status": "mixed",
      "note": "Periodic fund pensions fall under PPh 21. Separate final-tax rules cover pension benefits paid as a lump sum.",
      "audit": "corroborated"
    },
    "government": {
      "status": "taxable",
      "note": "Periodic public pensions fall under PPh 21 after permitted deductions.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "taxable",
      "note": "Regular employer pensions fall under PPh 21. Separate final-tax rules apply to lump sums.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "Ministry of Finance — Regulation 168/2023 on Article 21 withholding",
        "https://jdih.kemenkeu.go.id/api/download/e60a82e0-b218-40f5-9d18-b924aa1e11ce/2023pmkeuangan168.pdf"
      ],
      [
        "Directorate General of Taxes — PPh 21 withholding guide",
        "https://www.pajak.go.id/sites/default/files/2024-01/Buku%20Cermat%20Pemotongan%20PPh%20Pasal%2021_0.pdf#page=83"
      ],
      [
        "DJP · periodic and lump-sum PPh 21 · 2",
        "https://www.pajak.go.id/id/peraturan/bJ38oRelWY-16-pmk-03-2010"
      ]
    ]
  },
  "Ireland": {
    "private": {
      "status": "taxable",
      "note": "Personal pensions are taxable under PAYE, with separate lump-sum rules.",
      "audit": "corroborated"
    },
    "government": {
      "status": "taxable",
      "note": "State pension and public-service pension income taxable by default; social welfare pension may be paid without withholding.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "taxable",
      "note": "Private occupational pension treated as emoluments under PAYE; USC/PRSI can apply.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "Revenue — personal and occupational pension taxation",
        "https://www.revenue.ie/en/jobs-and-pensions/pension/private/index.aspx"
      ],
      [
        "Revenue — government and occupational pension treaty classification",
        "https://www.revenue.ie/en/life-events-and-personal-circumstances/moving-to-or-from-ireland/leaving-ireland/if-you-have-retired-and-are-moving-abroad.aspx"
      ]
    ]
  },
  "Isle of Man": {
    "private": {
      "status": "mixed",
      "note": "Under § 50C, the 30% commencement lump sum is tax-free. Excess payments are taxable. Check the scheme section.",
      "audit": "corroborated"
    },
    "government": {
      "status": "taxable",
      "note": "State retirement pension affects the recipient’s tax code. Allowances determine the amount due.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "taxable",
      "note": "The tax authority treats a Manx occupational pension like employment income for withholding.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "Isle of Man Government — pension legislative status",
        "https://www.gov.im/categories/tax-vat-and-your-money/income-tax-and-national-insurance/pensions/pensions-general-information/?iomg-device=Desktop"
      ],
      [
        "Income Tax Division — retirement",
        "https://www.gov.im/categories/tax-vat-and-your-money/income-tax-and-national-insurance/individuals/residents/retirement/"
      ],
      [
        "Income Tax Division · retirement and § 50C · 2",
        "https://www.gov.im/categories/tax-vat-and-your-money/income-tax-and-national-insurance/pensions/international-pension-schemes-50b-and-50c/"
      ]
    ]
  },
  "Israel": {
    "private": {
      "status": "mixed",
      "note": "Section 9A relief depends on retirement age, pension source and earlier use of exempt capital.",
      "audit": "corroborated"
    },
    "government": {
      "status": "mixed",
      "note": "Section 9(6ג) exempts National Insurance old-age benefits under chapter XI. The separate § 9A limits apply to public-service pensions.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "mixed",
      "note": "Employer pensions within § 9A receive limited relief. Earlier tax-free retirement awards can reduce the exemption.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "Israel Tax Authority — 2026 pension exemption under § 9A",
        "https://www.gov.il/BlobFolder/dynamiccollectorresultitem/employers-info-020226-1/he/IncomeTax_employers-info-020226-1.pdf#page=1"
      ],
      [
        "Government — senior citizen National Insurance pension",
        "https://www.gov.il/BlobFolder/generalpage/education_and_welfare_tuota/he/BituachLeumi_en.pdf#page=29"
      ],
      [
        "Income Tax Ordinance §§ 9(6ג), 9A and agency guidance · 3",
        "https://www.gov.il/BlobFolder/guide/2026-filling-out-form-161d/ar/Guides_IncomeTax_filling-out-form-161d-2026.pdf#page=2"
      ],
      [
        "Income Tax Ordinance §§ 9(6ג), 9A and agency guidance · 4",
        "https://psikan.com/laws/%D7%A4%D7%A7%D7%95%D7%93%D7%AA%20%D7%9E%D7%A1%20%D7%94%D7%9B%D7%A0%D7%A1%D7%94%20%D7%A1%27%209%286%D7%94%29"
      ]
    ]
  },
  "Italy": {
    "private": {
      "status": "mixed",
      "note": "For covered supplementary benefits, the taxable portion starts at 15%. Participation beyond 15 years reduces the rate, down to 9%.",
      "audit": "corroborated"
    },
    "government": {
      "status": "taxable",
      "note": "Article 49 treats public pensions as employment income for IRPEF.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "mixed",
      "note": "Ordinary work pensions enter IRPEF. Supplementary funds apply their separate benefit regime.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "Agenzia Entrate — IRPEF",
        "https://agenziaentrate.gov.it/portale/imposta-sul-reddito-delle-persone-fisiche-irpef-/infogen-imposta-sul-reddito-delle-persone-fisiche-irpef-"
      ],
      [
        "Agenzia Entrate — 2026 taxpayer instructions, public/private pension distinctions",
        "https://infoprecompilata.agenziaentrate.gov.it/portale/documents/10180/1822131/PF1_istruzioni_2026.pdf/1c12a5e2-2697-10d3-c6f1-d1447d87ae5a?version=1.0#page=175"
      ],
      [
        "TUIR art. 49 and Legislative Decree 252/2005 · 1",
        "https://www.covip.it/sites/default/files/legislazione_fondi/decreto_legislativo_252_2005.pdf#page=27"
      ],
      [
        "TUIR art. 49 and Legislative Decree 252/2005 · 2",
        "https://agenziaentrate.gov.it/portale/documents/20143/270670/DPR%2B22%2Bdicembre%2B1986%2Bn%2B917%2B%28Tuir%29_Testo%2Bunico%2Bdel%2B22_12_1986%2Bn.%2B917.pdf#page=83"
      ]
    ]
  },
  "Jamaica": {
    "private": {
      "status": "mixed",
      "note": "Approved superannuation pensions receive a limited exemption. Under age 55, relief applies only to pension income.",
      "audit": "corroborated"
    },
    "government": {
      "status": "mixed",
      "note": "Statutory scheme pensions receive limited relief. A separate age allowance applies from 65.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "mixed",
      "note": "Approved schemes receive pension relief. From age 55, unused relief can cover other income.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "Accountant General — pension administration and tax",
        "https://www.treasury.gov.jm/service/pension-administration/"
      ],
      [
        "Jamaica Information Service — pension tax relief (historical; thresholds require update)",
        "https://jis.gov.jm/tax-relief-for-pensioners/"
      ],
      [
        "JIS and Finance Ministry · pension relief · 1",
        "https://jis.gov.jm/media/2024/03/HMFPS-BUDGET-PRESENTATION_March-12new-upd.pdf#page=93"
      ],
      [
        "JIS and Finance Ministry · pension relief · 2",
        "https://www.mof.gov.jm/wp-content/uploads/HMFPS-BUDGET-PRESENTATION_March-12new-upd-003-1.pdf#page=93"
      ]
    ]
  },
  "Japan": {
    "private": {
      "status": "taxable",
      "note": "Personal insurance annuity net of corresponding premium is miscellaneous income; different beneficiary may trigger separate treatment.",
      "audit": "corroborated"
    },
    "government": {
      "status": "taxable",
      "note": "Public pensions included in miscellaneous income net of public-pension deduction.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "taxable",
      "note": "Eligible defined-benefit enterprise pensions fall within public-pension-equivalent computation; other occupational plans differ.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "NTA No. 1610 — personal annuity insurance",
        "https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1610.htm"
      ],
      [
        "NTA No. 1600 — public and enterprise pensions",
        "https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1600.htm?_fsi=f9Jwmv2l"
      ]
    ]
  },
  "Jersey": {
    "private": {
      "status": "mixed",
      "note": "Personal pensions are taxable by default; approved lump sums can receive limited exemption.",
      "audit": "corroborated"
    },
    "government": {
      "status": "taxable",
      "note": "Taxable Social Security/pension income counted with other income; exemption threshold applies.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "mixed",
      "note": "Occupational pension payments count as taxable income; eligible retirement lump sums differ.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "Government of Jersey — pension income and tax",
        "https://www.gov.je/TaxesMoney/IncomeTax/Individuals/TypesTaxableIncome/Pages/PensionIncome.aspx"
      ]
    ]
  },
  "Kazakhstan": {
    "private": {
      "status": "relief",
      "note": "From 2026, resident recipients pay no individual income tax on UAPF payments. Nonresidents fall outside this exemption.",
      "audit": "corroborated"
    },
    "government": {
      "status": "relief",
      "note": "State budget pension benefits are exempt.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "relief",
      "note": "UAPF funded pensions of residents receive 2026 relief; other occupational or private arrangements require classification.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "Government — 2026 UAPF withholding abolition",
        "https://www.gov.kz/org/gosreestr/press/article/details/214124?lang=en"
      ],
      [
        "Government — state pensions and UAPF changes",
        "https://www.gov.kz/org/vko-katon-karagay/press/news/details/1074458?lang=en"
      ],
      [
        "Government · UAPF payments from 2026",
        "https://www.gov.kz/org/sko-mamlyut/press/article/details/222152?lang=ru"
      ]
    ]
  },
  "Kenya": {
    "private": {
      "status": "mixed",
      "note": "Income Tax Act, First Schedule para. 53 exempts eligible registered individual retirement fund and retirement annuity benefits, subject to scheme and statutory conditions. Ill-health early withdrawals, withdrawals after 20 years of membership and death benefits also qualify; other products and ineligible distributions need review.",
      "audit": "corroborated"
    },
    "government": {
      "status": "relief",
      "note": "Income Tax Act § 8(10) and First Schedule para. 53 (as amended through 2026): public pension scheme and NSSF benefits at the retirement age specified by scheme rules are exempt. The paragraph also covers eligible early ill-health/20-year withdrawals, gratuities, pension-scheme allowances, retirement annuities and death benefits.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "relief",
      "note": "Income Tax Act, First Schedule para. 53 (as amended through 2026): registered pension/provident benefits at the scheme’s retirement age are exempt, with statutory relief for eligible ill-health/20-year withdrawals, gratuities, pension-scheme allowances, retirement annuities and death benefits. Check registration and payment type.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "KRA — Income Tax Act 2026, § 8",
        "https://www.kra.go.ke/images/publications/Income-Tax-Act-2026.pdf#page=35"
      ],
      [
        "KRA — 2025 gratuity exemption guidance",
        "https://www.kra.go.ke/news-center/public-notices/2246-guidance-on-tax-exemption-on-payment-of-gratuity"
      ],
      [
        "KRA — Income Tax Act 2026, First Schedule, para. 53",
        "https://www.kra.go.ke/images/publications/Income-Tax-Act-2026.pdf#page=100"
      ],
      [
        "Retirement Benefits Authority — 2024 amendments",
        "https://www.rba.go.ke/the-tax-laws-amendment-act-2024-a-detailed-analysis-of-the-amendments-benefiting-the-retirement-benefits-sector/"
      ]
    ]
  },
  "Kosovo": {
    "private": {
      "status": "mixed",
      "note": "Authorized fund pension payments face withholding. Check the fund and payment form for a personal withdrawal.",
      "audit": "corroborated"
    },
    "government": {
      "status": "mixed",
      "note": "The government old-age pension is exempt. A pension for past employment falls under separate income rules.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "taxable",
      "note": "The Kosovo Pension Savings Fund withholds tax when it pays a pension. The government old-age exemption is separate.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "Law 05/L-028 on Personal Income Tax",
        "https://www.atk-ks.org/wp-content/uploads/2017/07/LAW_NO._05_L_-028__ON_PERSONAL_INCOME_TAX.pdf#page=12"
      ],
      [
        "Tax Administration — tax treatment of lump-sum pensions (earlier guidance)",
        "https://www.atk-ks.org/wp-content/uploads/2017/08/Sh_P_Menyra_Tatuarjes_pensioneve_ENGLISH.pdf#page=1"
      ],
      [
        "Tax Administration · pension withholding and old-age relief · 1",
        "https://www.atk-ks.org/en/questions-and-answers-for-declaration-by-individuals-through-the-pd-form/"
      ],
      [
        "Tax Administration · pension withholding and old-age relief · 2",
        "https://www.atk-ks.org/wp-content/uploads/2017/08/Libri_Ligje_20111.pdf#page=467"
      ]
    ]
  },
  "Kuwait": {
    "private": {
      "status": "exempt",
      "note": "Kuwait imposes no personal income tax on a private pension.",
      "audit": "corroborated"
    },
    "government": {
      "status": "exempt",
      "note": "Kuwait imposes no personal income tax on a public pension.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "exempt",
      "note": "Kuwait imposes no personal income tax on an employer pension.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "Kuwait Direct Investment Promotion Authority — no personal income tax",
        "https://kdipa.gov.kw/wp-content/uploads/2025/11/Invest-in-Kuwait-Brochure-November-2025-1.pdf#page=12"
      ],
      [
        "KDIPA · individual taxation",
        "https://kdipa.gov.kw/wp-content/uploads/2021/03/Appendices.pdf#page=19"
      ]
    ]
  },
  "Kyrgyzstan": {
    "private": {
      "status": "mixed",
      "note": "Article 189 includes pensions. Article 191 exempts statutory pensions and specified personal insurance benefits. A private pension outside those exceptions enters income.",
      "audit": "corroborated"
    },
    "government": {
      "status": "relief",
      "note": "Article 191 exempts pensions established by Kyrgyz law. A voluntary supplement requires separate review.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "mixed",
      "note": "Statutory pensions are exempt. For a voluntary employer plan, check the payout against article 191 separately from contribution relief.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "Tax Code art. 189 — annual income, reproduced legislative text",
        "https://prg.kz/m/amp/document/31756556/13/1830000/"
      ],
      [
        "Ministry of Justice — Tax Code, official publication",
        "https://cbd.minjust.gov.kg/112340/edition/57656/ru"
      ],
      [
        "Tax Code consolidated as of August 2026 — text reproduction",
        "https://prg.kz/m/amp/document/31756556/13/1840000/"
      ],
      [
        "Consolidated Tax Code art. 191 — reproduced statutory text",
        "https://dalil.kg/document/112340/st-191"
      ],
      [
        "Tax Code arts. 189, 191 and private pension contracts · 1",
        "https://kenesh.salyk.kg/documents/29?versionId=299"
      ],
      [
        "Tax Code arts. 189, 191 and private pension contracts · 2",
        "https://fsa.gov.kg/wp-content/uploads/2024/03/216.pdf#page=4"
      ],
      [
        "Tax Code arts. 189, 191 and private pension contracts · 3",
        "https://portalpnk.kg/wp-content/uploads/2022/01/11225-NK-KR2022.pdf#page=136"
      ]
    ]
  },
  "Laos": {
    "private": {
      "status": "mixed",
      "note": "Article 34(3) exempts pensions. Article 34(13) separately covers life insurance benefits. Check contracts outside those categories.",
      "audit": "corroborated"
    },
    "government": {
      "status": "relief",
      "note": "Article 34(3) exempts retirement pensions. Salary for later work is separate.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "mixed",
      "note": "Article 34(3) covers pensions. Classify any wage or termination payment separately.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "Government Trade Portal — superseded Law No. 67/NA (2019)",
        "https://www.laotradeportal.gov.la/en-gb/site/display/1831"
      ],
      [
        "2019 Law art. 35 — unofficial translation (historical only)",
        "https://directoryofngos.org/wp-content/uploads/2023/07/Tax-Law_English.pdf#page=13"
      ],
      [
        "National Assembly — current Income Tax Law 88/NA, arts. 33–34, PDF pp. 16–18",
        "https://na.gov.la/wp-content/uploads/2021/11/70.-%E0%BA%81%E0%BA%BB%E0%BA%94%E0%BB%9D%E0%BA%B2%E0%BA%8D%E0%BA%A7%E0%BB%88%E0%BA%B2%E0%BA%94%E0%BB%89%E0%BA%A7%E0%BA%8D%E0%BA%AD%E0%BA%B2%E0%BA%81%E0%BA%AD%E0%BA%99%E0%BA%A5%E0%BA%B2%E0%BA%8D%E0%BB%84%E0%BA%94%E0%BB%89-2025.pdf#page=18"
      ]
    ]
  },
  "Latvia": {
    "private": {
      "status": "mixed",
      "note": "Separate the return of personal contributions from taxable investment income. A recent contribution deduction can require adjustment.",
      "audit": "corroborated"
    },
    "government": {
      "status": "mixed",
      "note": "Public pension taxed by default above pensioner non-taxable minimum.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "mixed",
      "note": "Employer-funded supplementary capital is taxable at payout. Separate the employee-funded portion.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "State Revenue Service — PIT and pensioner minimum",
        "https://www.vid.gov.lv/en/personal-income-tax"
      ],
      [
        "State Revenue Service — PIT rates, pension and private funds",
        "https://www.vid.gov.lv/en/personal-income-tax-rates"
      ],
      [
        "VID and income tax law · third-pillar capital · 1",
        "https://www.vid.gov.lv/lv/media/1912/download?attachment=#page=9"
      ],
      [
        "VID and income tax law · third-pillar capital · 2",
        "https://m.likumi.lv/ta/id/271317-grozijumi-likuma-par-iedzivotaju-ienakuma-nodokli"
      ]
    ]
  },
  "Lebanon": {
    "private": {
      "status": "taxable",
      "note": "Lebanon taxes residents on private fund pensions and lifetime allowances. For nonresidents, the rule requires Lebanese service.",
      "audit": "corroborated"
    },
    "government": {
      "status": "mixed",
      "note": "Payments from public funds fall within the pension income provisions, subject to listed exemptions.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "taxable",
      "note": "Private fund pensions paid to residents enter income. For nonresidents, tax applies to benefits for work in Lebanon.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "Income Tax Law, arts. 46–47",
        "https://www.finance.gov.lb/en-us/Taxation/LRT/Documents/%D9%82%D8%A7%D9%86%D9%88%D9%86%20%D8%B6%D8%B1%D9%8A%D8%A8%D8%A9%20%D8%A7%D9%84%D8%AF%D8%AE%D9%84.pdf#page=25"
      ],
      [
        "Finance Ministry — salary, wage and retirement-pension tax",
        "https://www.finance.gov.lb/ar-lb/Taxation/Individuals/D-S/Pages/Tax-on-DASS.aspx"
      ],
      [
        "Income Tax Law and Finance Ministry · private funds · 1",
        "https://finance.gov.lb/ar-lb/Taxation/Individuals/D-S/Pages/Tax-on-DASS.aspx"
      ]
    ]
  },
  "Lithuania": {
    "private": {
      "status": "mixed",
      "note": "Third-pillar relief depends on contract date, duration and age or disability. The five-year test alone is insufficient.",
      "audit": "corroborated"
    },
    "government": {
      "status": "relief",
      "note": "Article 17 exempts covered state, municipal and social insurance pensions.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "mixed",
      "note": "From 2026, specified second-pillar payouts are exempt under article 17. Check the statutory withdrawal route.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "VMI — 2026 funded pension payout taxation",
        "https://www.vmi.lt/evmi/web/guest/del-ismoku-pagal-pensiju-kaupimo-istatyma-apmokestinimo-nuo-2026-m"
      ],
      [
        "Law on Personal Income Tax, art. 17 (official translation; verify current amendment)",
        "https://e-seimas.lrs.lt/rs/legalact/TAD/TAIS.315889/"
      ],
      [
        "GPMĮ art. 17 · public and funded benefits · 1",
        "https://www.vmi.lt/evmi/documents/20142/391224/GPM%2Baktualus%2Bkomentaras%2B%28aktuali%2Bredakcija%2B2026-12-29%29%2B.pdf/541c2138-7e9c-3e99-33bf-fc547c5cdc28?t=1798539716264#page=198"
      ],
      [
        "GPMĮ art. 17 · public and funded benefits · 2",
        "https://e-seimas.lrs.lt/portal/legalActPrint/lt?actualEditionId=QTlvfEvkKY&category=TAD&csrt=11423870745619322669&documentId=TAIS.171369&jfwid=qwqyqb7p8"
      ]
    ]
  },
  "Luxembourg": {
    "private": {
      "status": "mixed",
      "note": "Third-pillar plan benefits have distinct tax treatment: annuity and lump-sum rules differ.",
      "audit": "corroborated"
    },
    "government": {
      "status": "taxable",
      "note": "Ordinary pension income is taxable by default; tax credits and allowances affect net liability.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "relief",
      "note": "Domestic employer-sponsored supplementary pension benefits, including eligible annuity or lump sum, are exempt for resident recipients.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "Guichet — employer-sponsored supplementary pension tax",
        "https://guichet.public.lu/en/citoyens/fiscalite/declaration-impot-decompte/pension/perception-pension/traitement-fiscal-pension-employeur.html"
      ],
      [
        "Guichet — private pension plans",
        "https://guichet.public.lu/en/citoyens/fiscalite/declaration-impot-decompte/pension/perception-pension/plan-prevoyance-vieillesse.html"
      ]
    ]
  },
  "Malaysia": {
    "private": {
      "status": "mixed",
      "note": "Annuities and unapproved pensions taxable by default unless specifically exempt; approved relief is conditional.",
      "audit": "corroborated"
    },
    "government": {
      "status": "mixed",
      "note": "Sch. 6 para. 30: exempt at 55, statutory compulsory age or certified ill health; optional early retirement taxed until 55. Only highest pension exempt.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "mixed",
      "note": "HASiL approval required; same age, ill-health and multiple-pension rules. Ineligible payouts taxable by default.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "HASiL — pension FAQ",
        "https://www.hasil.gov.my/en/individu/soalan-lazim-individu/"
      ],
      [
        "HASiL — pension exemptions and retirement conditions",
        "https://www.hasil.gov.my/en/syarikat/pengecualian-cukai/"
      ],
      [
        "HASiL — 2026 guidance, Schedule 6 para. 30",
        "https://mytax.hasil.gov.my/assets/pdf/Navigasi%20HASiL%202026%20%28updated%20as%2028.04.2026%29%28latest18.5.26%29.pdf"
      ]
    ]
  },
  "Maldives": {
    "private": {
      "status": "mixed",
      "note": "Annuities paid under the Maldives Pension Act are exempt; other private annuities are not automatically within that exemption.",
      "audit": "corroborated"
    },
    "government": {
      "status": "relief",
      "note": "Basic pension and retirement pension under the Pension Act are exempt.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "relief",
      "note": "Statutory retirement pension/annuity under the Pension Act is exempt; supplemental extra-statutory plans need verification.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "MIRA — exempt pension income",
        "https://www.mira.gov.mv/Pages/View/ictindividualsexempt"
      ]
    ]
  },
  "Malta": {
    "private": {
      "status": "mixed",
      "note": "Eligible pension income after age 61 exempt up to 2026 combined cap; private benefits outside pension definition differ.",
      "audit": "corroborated"
    },
    "government": {
      "status": "mixed",
      "note": "Eligible public retirement pension included in age-61 exemption up to combined ceiling.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "mixed",
      "note": "Eligible occupational pension income after age 61 included in capped pension exemption.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "MTCA — pension exemption from age 61",
        "https://mtca.gov.mt/personal-tax/pensioners/tax-exemption-on-pension-income-received-after-61-years-of-age"
      ],
      [
        "MTCA — pension tax manual",
        "https://mtca.gov.mt/docs/default-source/documents/manual-on-taxation-of-pension-income---dec-20243eadc2cf-34f0-49f7-b30d-382e9f51515c.pdf#page=8"
      ]
    ]
  },
  "Mauritius": {
    "private": {
      "status": "mixed",
      "note": "Approved personal schemes can use the aggregate exemption for pension commutation. Ordinary installments follow separate rules.",
      "audit": "corroborated"
    },
    "government": {
      "status": "mixed",
      "note": "Retirement pension exemptions depend on annual limit and eligibility; check applicable year's amounts.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "mixed",
      "note": "Covered commutations share a limit with specified retirement benefits. Only the amount within the available limit is exempt.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "MRA — exempt income",
        "https://www.mra.mu/index.php/individuals/exempt-income?highlight=WyJyZXNpZGVudCJd"
      ],
      [
        "MRA — pension lump-sum ruling",
        "https://www.mra.mu/download/CompITVATRulingsreviewed010725.pdf#page=166"
      ],
      [
        "MRA · commuted pensions and retirement relief",
        "https://www.mra.mu/download/PAYEGuide.pdf#page=34"
      ]
    ]
  },
  "Mexico": {
    "private": {
      "status": "mixed",
      "note": "Covered retirement annuities share the statutory daily exemption across payers. The excess is taxable.",
      "audit": "corroborated"
    },
    "government": {
      "status": "mixed",
      "note": "Specified retirement pensions exempt only up to statutory ceiling under art. 93(IV)–(V).",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "mixed",
      "note": "Eligible employer retirement benefits and pensions receive capped exemption; employment severance separate.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "SAT — Income Tax Law art. 93",
        "https://wwwmat.sat.gob.mx/articulo/15199/articulo-93"
      ],
      [
        "SAT — retirement benefit exemption guidance",
        "https://www.sat.gob.mx/minisitio/NormatividadRMFyRGCE/documentos2025/rmf/anexos/Anexo3_RMF2025_03012025.pdf#page=44"
      ]
    ]
  },
  "Moldova": {
    "private": {
      "status": "taxable",
      "note": "Tax Code art. 68 includes non-state pension fund distributions in the recipient’s gross income, while the fund’s income is exempt. Standalone insurance annuities need separate classification.",
      "audit": "corroborated"
    },
    "government": {
      "status": "relief",
      "note": "State social insurance pensions paid from the statutory budget are exempt.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "mixed",
      "note": "State social insurance pensions are exempt. Nonstate fund payments enter the beneficiary’s gross income.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "State Tax Service — tax treatment of pensions, art. 20(a)",
        "https://www.sfs.md/en/generalization-database-question/53"
      ],
      [
        "State Tax Service — non-state fund payments",
        "https://sfs.md/uploads/document/231/document/manualul-privind-deservirea-contrib-6602e5bbe1bfd.pdf#page=92"
      ],
      [
        "Tax Code arts. 64–68 — official legislative database, earlier consolidation; check current amendments",
        "https://www.legis.md/cautare/downloadpdf/131025#page=64"
      ],
      [
        "SFS · Tax Code art. 20 and nonstate funds · 1",
        "https://www.sfs.md/ro/intrebare-baza-de-date-generalizare/53"
      ]
    ]
  },
  "Monaco": {
    "private": {
      "status": "exempt",
      "note": "Monaco imposes no personal income tax on residents. French nationals within the 1963 convention must check French tax.",
      "audit": "corroborated"
    },
    "government": {
      "status": "exempt",
      "note": "No Monaco personal income tax for most residents; French-national exception applies.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "exempt",
      "note": "No Monaco personal income tax for most residents; French-national exception applies.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "Monaco Government — personal tax regime and French convention",
        "https://documents.gouv.mc/www/mwbo/brochure/en/sources/projet/Brochure-MWBO-EN.pdf#page=56"
      ],
      [
        "Government · residence and French nationality",
        "https://monservicepublic.gouv.mc/content/download/48067/file/welcomeofficeFR.pdf?inLanguage=fre-FR&version=1#page=28"
      ]
    ]
  },
  "Montenegro": {
    "private": {
      "status": "mixed",
      "note": "The pension exclusion does not classify every investment annuity as a pension. Check the legal payment category.",
      "audit": "corroborated"
    },
    "government": {
      "status": "mixed",
      "note": "Ordinary statutory pensions excluded, except pensions under the law governing salaries of state/public officials.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "mixed",
      "note": "The pension exclusion has exceptions for certain officeholders. Classify other employer payments separately.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "Government — Personal Income Tax Act, pension exclusion",
        "https://wapi.gov.me/download/d708eddc-4101-4c20-b77a-90c176ff0a41?version=1.0#page=2"
      ],
      [
        "Personal Income Tax Law · pension exclusion",
        "https://wapi.gov.me/download/46cb0eaf-9507-420b-a6c0-3a708859fced?version=1.0#page=9"
      ]
    ]
  },
  "Morocco": {
    "private": {
      "status": "mixed",
      "note": "Basic-regime life annuities receive full relief from 2026. The special CIMR group rule does not cover every individual contract.",
      "audit": "corroborated"
    },
    "government": {
      "status": "relief",
      "note": "Basic-regime retirement pensions are exempt from 2026. Check supplementary payments separately.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "mixed",
      "note": "From 2026, specified CIMR group pensions and annuities are exempt under CGI arts. 57(27) and 28(III). Other plans require separate review.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "Tax Administration — 2026 tax expenditure report, basic pension exemption",
        "https://www.tax.gov.ma/wps/wcm/connect/2138aab3-5823-40b4-8771-c91e1e7838e0/Rapport-depenses-fiscales_Fr.pdf?MOD=AJPERES#page=78"
      ],
      [
        "DGI — foreign-source pensions (separate transfer rules)",
        "https://www.tax.gov.ma/wps/wcm/connect/a972d8b8-f1a6-44de-887c-3f84fee8a83f/MRE-FR-2023.pdf?MOD=AJPERES#page=14"
      ],
      [
        "Ministry of Economy and Finance — 2026 basic pension exemption (indexed; direct retrieval unavailable)",
        "https://www.finances.gov.ma/En/Pages/detail-actualite.aspx?fiche=7520"
      ],
      [
        "Ministry of Economy and Finance — 2026 General Tax Code (indexed)",
        "https://www.finances.gov.ma/Publication/dgi/2025/cgi-2026-fr.pdf#page=125"
      ],
      [
        "Finance Ministry · 2026 basic and CIMR relief · 1",
        "https://www.finances.gov.ma/Publication/db/2026/Note-presentation_Fr.pdf#page=128"
      ],
      [
        "Finance Ministry · 2026 basic and CIMR relief · 2",
        "https://www.finances.gov.ma/Publication/dgi/2025/note-synthetique-mesures-fiscalesLF20265.pdf#page=7"
      ]
    ]
  },
  "Namibia": {
    "private": {
      "status": "mixed",
      "note": "Specified retirement annuity and preservation fund lump sums receive relief. A monthly annuity follows separate rules.",
      "audit": "corroborated"
    },
    "government": {
      "status": "taxable",
      "note": "Regular pensions enter income unless a statutory exemption applies. A lump-sum exemption does not cover every installment.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "mixed",
      "note": "Pension and provident fund lump sums have separate exemptions. Fund type and reason for payment determine relief.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "NamRA — Schedule 20 exempt income",
        "https://www.namra.org.na/tax-schedules/schedule/schedule-20"
      ],
      [
        "Income Tax Act 1981 — legislative text reproduction",
        "https://namiblii.org/akn/na/act/1981/24/eng%402024-09-16/source.pdf#page=35"
      ]
    ]
  },
  "Nepal": {
    "private": {
      "status": "mixed",
      "note": "Approved fund lump sums exclude the greater of 50% of the payment or NPR 500,000 in computing the gain.",
      "audit": "corroborated"
    },
    "government": {
      "status": "mixed",
      "note": "For a government retirement lump sum, deduct the greater of half the payment or NPR 500,000. Periodic pensions follow separate rules.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "mixed",
      "note": "The special lump-sum calculation covers approved funds. Confirm fund approval before deducting the statutory amount.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "Nepal Income Tax Act § 65 — retirement payments (government-hosted unofficial translation)",
        "https://giwmscdnone.gov.np/media/pdf_upload/bp1_jhzhhbf.pdf#page=62"
      ],
      [
        "Nepal Income Tax Act § 88 — withholding (government-hosted unofficial translation)",
        "https://giwmscdnone.gov.np/media/pdf_upload/bp1_jhzhhbf.pdf#page=79"
      ],
      [
        "Income Tax Act § 65 · retirement payments",
        "https://ird.gov.np/public/pdf/2043238011.pdf#page=120"
      ]
    ]
  },
  "Netherlands": {
    "private": {
      "status": "mixed",
      "note": "Periodic private annuity payments are taxable according to deducted versus nondeducted contributions.",
      "audit": "corroborated"
    },
    "government": {
      "status": "taxable",
      "note": "AOW and other public pension income enter ordinary income tax; total income and credits determine result.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "taxable",
      "note": "Work-related pensions can enter income tax with withholding; lump-sum/commutation rules differ.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "Belastingdienst — individual annuity taxation",
        "https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/prive/werk_en_inkomen/lijfrente/waarover-betaalt-u-belasting/"
      ],
      [
        "Belastingdienst — AOW and pension tax withholding",
        "https://www.belastingdienst.nl/wps/wcm/connect/nl/aow/content/hoge-aanslag-aow"
      ]
    ]
  },
  "New Zealand": {
    "private": {
      "status": "mixed",
      "note": "KiwiSaver withdrawal not taxed (earnings taxed in fund); other annuities can be taxable.",
      "audit": "corroborated"
    },
    "government": {
      "status": "taxable",
      "note": "NZ Super is taxable, typically withheld by MSD.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "mixed",
      "note": "KiwiSaver employer-supported withdrawals are not taxed; other pension/annuity products require classification.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "Inland Revenue — KiwiSaver withdrawal tax",
        "https://www.ird.govt.nz/kiwisaver/kiwisaver-individuals/taxing-kiwisaver-income"
      ],
      [
        "Inland Revenue — pension/annuity and foreign superannuation distinction",
        "https://www.taxtechnical.ird.govt.nz/new-legislation/act-articles/taxation-annual-rates-foreign-superannuation-and-remedial-matters-act-2014/taxation-of-foreign-superannuation"
      ],
      [
        "Inland Revenue — NZ Super",
        "https://www.ird.govt.nz/income-tax/income-tax-for-individuals/types-of-individual-income/benefits-nz-superannuation-student-allowance"
      ]
    ]
  },
  "Nicaragua": {
    "private": {
      "status": "mixed",
      "note": "Benefits from a fund with official approval or special statutory regulation receive relief. Ordinary savings contracts require separate review.",
      "audit": "corroborated"
    },
    "government": {
      "status": "relief",
      "note": "Benefits paid by social-security regimes, including retirement pensions, are exempt under Law 822 art. 19(5).",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "relief",
      "note": "The exemption covers benefits from approved or specially regulated pension funds outside social security.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "Law No. 822 — Tax Concertation (official ministry copy)",
        "https://www.mem.gob.ni/wp-content/uploads/2023/08/Ley-No.-822.pdf#page=6"
      ],
      [
        "DGI — work-income exemptions and withholding",
        "https://www.dgi.gob.ni/FAQ/materia_imponible_y_hecho_gene.htm"
      ],
      [
        "Treasury · approved savings and pension funds",
        "https://digesto.asamblea.gob.ni/consultas/util/pdf.php?rdd=WfMNlDaVr2w%3D&type=rdd#page=20"
      ]
    ]
  },
  "North Macedonia": {
    "private": {
      "status": "mixed",
      "note": "Voluntary funded benefits exclude the participant’s own contributions and contributions already taxed.",
      "audit": "corroborated"
    },
    "government": {
      "status": "taxable",
      "note": "Pension income is calculated net of contributions and personal tax exemption.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "mixed",
      "note": "Pension income enters the annual calculation. Voluntary fund benefits exclude personal or previously taxed contributions.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "Public Revenue Office — pension income tax base",
        "https://www.ujp.gov.mk/en/vodic/category/539"
      ],
      [
        "Public Revenue Office — funded pension computation",
        "https://ujp.gov.mk/files/attachment/0000/1662/08-8477-1_____________2025_14.12.2026.pdf#page=10"
      ]
    ]
  },
  "Norway": {
    "private": {
      "status": "mixed",
      "note": "New IPS withdrawals taxed as ordinary income, not personal income/bracket or national insurance income; older plans differ.",
      "audit": "corroborated"
    },
    "government": {
      "status": "taxable",
      "note": "National Insurance pension and AFP taxed with pension deductions and credits.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "taxable",
      "note": "Occupational pension income taxed by default under pension provisions; product-specific exceptions apply.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "Tax Administration — individual pension saving scheme",
        "https://www.skatteetaten.no/en/person/taxes/get-the-taxes-right/employment-benefits-and-pensions/pension-and-disability-benefit/a-new-scheme-concerning-tax-favourable-individual-pension-saving/"
      ],
      [
        "Tax Administration — pension and AFP taxation",
        "https://www.skatteetaten.no/en/person/taxes/get-the-taxes-right/employment-benefits-and-pensions/pension-and-disability-benefit/tax-rules-for-pensioners/old-age-pension-and-early-retirement-pension-afp"
      ]
    ]
  },
  "Oman": {
    "private": {
      "status": "exempt",
      "note": "No general personal income tax through 2027. Royal Decree 56/2025 takes effect in 2028: Tax Authority guidance includes retirement pensions in total income; net income is the amount above OMR 42,000 and the 5% rate applies to taxable income after applicable deductions and exemptions. Do not project the 2026 classification into 2028.",
      "audit": "corroborated"
    },
    "government": {
      "status": "exempt",
      "note": "No general personal income tax through 2027. Royal Decree 56/2025 takes effect in 2028: Tax Authority guidance includes retirement pensions in total income; net income is the amount above OMR 42,000 and the 5% rate applies to taxable income after applicable deductions and exemptions. Do not project the 2026 classification into 2028.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "exempt",
      "note": "No general personal income tax through 2027. Royal Decree 56/2025 takes effect in 2028: Tax Authority guidance includes retirement pensions in total income; net income is the amount above OMR 42,000 and the 5% rate applies to taxable income after applicable deductions and exemptions. Do not project the 2026 classification into 2028.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "Oman Tax Authority — PIT law effective date",
        "https://tms.taxoman.gov.om/portal/w/issuance-of-personal-income-tax-pit-law"
      ],
      [
        "Tax Authority — PIT FAQs",
        "https://tms.taxoman.gov.om/portal/web/taxportal/personal-income-tax-faqs"
      ],
      [
        "Oman Tax Authority — FAQ questions 3, 5 and 6, pension income and tax base",
        "https://tms.taxoman.gov.om/portal/personal-income-tax-faqs"
      ]
    ]
  },
  "Pakistan": {
    "private": {
      "status": "mixed",
      "note": "Voluntary pension withdrawals at retirement face withholding on amounts above 50% of the balance, subject to exceptions for approved income arrangements.",
      "audit": "corroborated"
    },
    "government": {
      "status": "mixed",
      "note": "Before age 70, former-employer pensions face 5% tax on the excess over PKR 10 million a year. Check reemployment separately.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "mixed",
      "note": "The former-employer pension rule taxes the excess over PKR 10 million at 5% before age 70. Continuing employment and fund withdrawals follow separate rules.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "Finance Act 2025 — former-employer pension schedule",
        "https://download1.fbr.gov.pk/Docs/2025629106147620FInanceAct2025.pdf#page=86"
      ],
      [
        "FBR — Finance Act circular, pension taxation",
        "https://download1.fbr.gov.pk/Docs/2025841183918948CircularNo01of2025-26IncomeTax.pdf#page=3"
      ],
      [
        "Income Tax Ordinance §§ 12, 156B · 1",
        "https://download1.fbr.gov.pk/Docs/2026226162211364IncomeTaxOrdinance2001-Amended-20.02.2026.pdf#page=68"
      ],
      [
        "Income Tax Ordinance §§ 12, 156B · 2",
        "https://download1.fbr.gov.pk/Docs/2025841183918948CircularNo01of2025-26IncomeTax.pdf#page=2"
      ],
      [
        "Income Tax Ordinance §§ 12, 156B · 3",
        "https://download1.fbr.gov.pk/Docs/20186291463931170Brochure_Collectionanddeductionoftaxatsource.pdf?kfkfknglngdbaaai%3Fjmoppphdbaimophl%3Fdjmglfcbaimohdbi%3Fdjmglfkfknglfkng=#page=40"
      ]
    ]
  },
  "Panama": {
    "private": {
      "status": "mixed",
      "note": "Article 708(o) exempts scheduled payments under a Law 10 retirement plan. A standalone investment annuity needs a separate exemption.",
      "audit": "corroborated"
    },
    "government": {
      "status": "relief",
      "note": "Article 708(h) exempts Caja de Seguro Social benefits for covered risks, including old age.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "relief",
      "note": "Article 708(o) exempts periodic Law 10 benefits. The employee termination exemption covers retirement or indefinite leave.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "Fiscal Code art. 696 — gross income",
        "https://dgi.mef.gob.pa/INM/LDR/Ley%20N%C2%B0%2006%20de%2003%20de%20febrero%20de%202005.pdf#page=89"
      ],
      [
        "DGI — domestic employment income including pensions",
        "https://dgi.mef.gob.pa/DInforme/GD-ISR.php/DJRP-Juridica"
      ],
      [
        "Fiscal Code art. 708(h), (o) and Law 10 · 1",
        "https://www.organojudicial.gob.pa/uploads/wp_repo/blogs.dir/cendoj/AREA_ADMINISTRATIVA/ley_6_de_2005_que_implementa_un_programa_de_equidad_fiscal.pdf#page=22"
      ],
      [
        "Fiscal Code art. 708(h), (o) and Law 10 · 2",
        "https://participacionciudadana.contraloria.gob.pa/wp-content/uploads/2024/02/codigo-fiscal2.pdf#page=119"
      ],
      [
        "Fiscal Code art. 708(h), (o) and Law 10 · 3",
        "https://www.css.gob.pa/wp-content/uploads/2026/05/LEY-6-DE-2005-G.O.-25232-EQUIDAD-FISCAL.pdf#page=19"
      ]
    ]
  },
  "Paraguay": {
    "private": {
      "status": "mixed",
      "note": "The exemption covers pensions from listed voluntary private funds with individual accounts and benefits from age 55. Distinguish an early cash withdrawal.",
      "audit": "corroborated"
    },
    "government": {
      "status": "relief",
      "note": "The exemption covers listed statutory retirement funds and noncontributory pensions.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "mixed",
      "note": "Employer funding alone does not determine relief. Check whether a listed retirement institution pays the benefit as a pension.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "Law 6380/2019, art. 56(8)",
        "https://www.bacn.gov.py/leyes-paraguayas/9332/ley-n-6380-de-modernizaci-n-y-simplificaci-n-del-sistema-tributario-nacional"
      ],
      [
        "DNIT — Decree 3184/2019 regulated private retirement funds",
        "https://www.dnit.gov.py/documents/20123/218007/IRP-RGC_tratamiento%2Bde%2Bexcedentes%2Bque%2Bintegran%2Bfondos%2Bjubilatorios%2BN%C2%B02.pdf/e66837c3-f16c-bb95-559c-631be15143ec?t=1683061074384#page=1"
      ],
      [
        "DNIT — ruling on early withdrawals",
        "https://www.dnit.gov.py/documents/20123/422349/IRP-RSP%2B-%2Btratamiento%2Bimpositivo%2Bde%2Blos%2Baportes%2Bjubilatorios%2Bretirados%2Banticipadamente-N%C2%B0344%2Bcv-1.pdf/a4645d23-3e56-f2de-8f34-7e3e1779cf15?t=1691510202009#page=2"
      ],
      [
        "Law 6380 art. 56 and Decree 3184 art. 10 · 2",
        "https://www.dnit.gov.py/documents/20123/1396787/IRP%2BRSP%2B2026.pdf/487f6ad5-6d37-8667-0bcf-dc81529baeb4?t=1770726638054.pdf#page=8"
      ]
    ]
  },
  "Peru": {
    "private": {
      "status": "mixed",
      "note": "A life annuity bought with wages already received generates taxable investment income. The work-pension exclusion requires a benefit arising directly from personal work.",
      "audit": "corroborated"
    },
    "government": {
      "status": "relief",
      "note": "Employment-origin public retirement, survivor and disability pensions are outside income tax.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "relief",
      "note": "Employment-origin retirement pensions and lifetime annuities are outside tax under Income Tax Law art. 18(d).",
      "audit": "corroborated"
    },
    "sources": [
      [
        "SUNAT — 2025 personal income return instructions, art. 18(d)",
        "https://renta.sunat.gob.pe/sites/default/files/inline-files/AYUDA_FV_%20709_2025.pdf#page=6"
      ],
      [
        "SUNAT · report 171-2005 and work pensions · 1",
        "https://renta.sunat.gob.pe/personas/rentas-de-quinta-categoria"
      ],
      [
        "SUNAT · report 171-2005 and work pensions · 2",
        "https://www.sunat.gob.pe/legislacion/oficios/2005/oficios/i1712005.htm"
      ]
    ]
  },
  "Philippines": {
    "private": {
      "status": "mixed",
      "note": "An annuity payment excludes returned premiums. The exclusion stops at the amount invested.",
      "audit": "corroborated"
    },
    "government": {
      "status": "relief",
      "note": "SSS and GSIS benefits qualify for statutory income exclusion; distinct government pension plans should be verified.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "mixed",
      "note": "Qualified reasonable private-employer retirement plan benefits can be exempt under § 32(B)(6)(a)/RA 4917, subject to age, service and once-only rules.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "Supreme Court — Tax Code § 32(B)(6), SSS and GSIS exclusions",
        "https://lawphil.net/judjuris/juri2019/sep2019/gr_217910_2019.html"
      ],
      [
        "Republic Act No. 4917 — Lawphil reproduction",
        "https://lawphil.net/statutes/repacts/ra1967/ra_4917_1967.html"
      ],
      [
        "Republic Act 4917 — private retirement plan",
        "https://elibrary.judiciary.gov.ph/thebookshelf/showdocs/2/20729"
      ],
      [
        "BIR — tax-qualified retirement plans",
        "https://bir-cdn.bir.gov.ph/BIR/pdf/RMC%20No.%2013-2024.pdf#page=4"
      ],
      [
        "Republic Act 8424 § 32(B)(2) · 1",
        "https://ldr.senate.gov.ph/legislative%2Bissuances/Republic%20Act%20No.%208424"
      ],
      [
        "Republic Act 8424 § 32(B)(2) · 2",
        "https://lawphil.net/statutes/repacts/ra1997/pdf/ra_8424_1997.pdf#page=44"
      ]
    ]
  },
  "Poland": {
    "private": {
      "status": "mixed",
      "note": "Eligible IKE withdrawals are tax-free; IKZE and other products have separate tax regimes.",
      "audit": "corroborated"
    },
    "government": {
      "status": "taxable",
      "note": "Statutory pension income normally taxed; threshold and income deductions apply.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "mixed",
      "note": "From age 60, taking 25% upfront and 75% in at least 120 monthly installments avoids gains tax. Faster withdrawals can trigger tax on earnings.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "Ministry of Finance — pension income",
        "https://podatki.gov.pl/podatki-osobiste/pit/informacje-podstawowe/co-jest-opodatkowane/dochody-z-emerytury-lub-renty"
      ],
      [
        "Ministry of Family, Labour and Social Policy — IKE withdrawals and tax relief",
        "https://www.gov.pl/web/rodzina/ike-najczesciej-zadawane-pytania"
      ],
      [
        "Official IKE and IKZE Act, art. 34 — IKE withdrawal conditions",
        "https://eli.gov.pl/api/acts/DU/2026/91/text/T/D20260091L.pdf#page=12"
      ],
      [
        "PPK · retirement withdrawals",
        "https://mojeppk.pl/strefa-wiedzy/jak-wyglada-wyplata-z-ppk-po-ukonczeniu-60-r-z"
      ]
    ]
  },
  "Portugal": {
    "private": {
      "status": "mixed",
      "note": "Insurance company, pension fund and related annuities fall under Category H where statutory requirements met; basis and product affect tax.",
      "audit": "corroborated"
    },
    "government": {
      "status": "taxable",
      "note": "Government, old-age and survivor pensions included in Category H with deductions.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "taxable",
      "note": "Employment retirement benefits paid by funds and insurers within art. 11 are Category H; contribution basis deduction may apply.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "Portuguese Income Tax Code art. 11",
        "https://info.portaldasfinancas.gov.pt/pt/informacao_fiscal/codigos_tributarios/cirs_rep/Pages/irs11.aspx"
      ],
      [
        "Tax Authority — Category H pensions FAQ",
        "https://info.portaldasfinancas.gov.pt/pt/apoio_contribuinte/questoes_frequentes/Pages/faqs-00351.aspx"
      ]
    ]
  },
  "Qatar": {
    "private": {
      "status": "exempt",
      "note": "Qatar imposes no personal income tax on a resident’s nonbusiness pension annuity.",
      "audit": "corroborated"
    },
    "government": {
      "status": "exempt",
      "note": "No personal income tax applies to a domestic public pension.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "exempt",
      "note": "No personal income tax applies to a former employee’s ordinary retirement pension.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "General Tax Authority — personal income tax summary",
        "https://gta.gov.qa/en/investors.page?componentID=1755503020812&submit=true"
      ],
      [
        "General Tax Authority — Income Tax Law No. 24 of 2018",
        "https://gta.gov.qa/assets/pdf/Law%20No.%20%2824%29%20of%202018%20Promulgating%20the%20Income%20Tax%20Law%20%283%29.pdf#page=3"
      ]
    ]
  },
  "Romania": {
    "private": {
      "status": "mixed",
      "note": "For voluntary fund payouts, subtract net contributions before the RON 3,000 allowance. A single payment gets one allowance. Installments use the monthly rule.",
      "audit": "corroborated"
    },
    "government": {
      "status": "mixed",
      "note": "Deduct the monthly RON 3,000 allowance and any deductible health contribution from the pension before income tax.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "mixed",
      "note": "Privately managed fund benefits exclude net contributions. Apply the RON 3,000 allowance according to payout form and deduct applicable health contributions.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "ANAF — pension income definition",
        "https://static.anaf.ro/static/10/Brasov/Brasov/VenPensiiChirii2025.pdf#page=4"
      ],
      [
        "ANAF — pension income tax calculation",
        "https://static.anaf.ro/static/10/Brasov/Brasov/VenPensiiChirii2025.pdf#page=6"
      ],
      [
        "Fiscal Code art. 100 · pension tax base · 1",
        "https://static.anaf.ro/static/10/Anaf/legislatie/L_141_2025.pdf#page=3"
      ],
      [
        "Fiscal Code art. 100 · pension tax base · 2",
        "https://static.anaf.ro/static/10/Anaf/legislatie/L_244_2024.pdf#page=1"
      ]
    ]
  },
  "Russia": {
    "private": {
      "status": "relief",
      "note": "A pension under your own contract for your own benefit with a licensed Russian nonstate fund is excluded. Surrender payments follow separate rules.",
      "audit": "corroborated"
    },
    "government": {
      "status": "relief",
      "note": "Statutory state/insurance pensions and associated fixed payments are excluded from individual income tax.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "taxable",
      "note": "Pensions under an employer’s contract with a Russian nonstate pension fund enter taxable income.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "Federal Tax Service — state and insurance pension exemption",
        "https://www.nalog.gov.ru/rn38/ifns/imns38_08/events/16641319/"
      ],
      [
        "FTS — non-government pensions and tax",
        "https://www.nalog.gov.ru/rn28/news/activities_fts/16626227/"
      ],
      [
        "Federal Tax Service · nonstate pensions · 1",
        "https://www.nalog.gov.ru/rn77/taxation/taxes/ndfl/4227322/"
      ],
      [
        "Federal Tax Service · nonstate pensions · 2",
        "https://www.nalog.gov.ru/rn38/taxation/taxes/6034901/"
      ]
    ]
  },
  "Saudi Arabia": {
    "private": {
      "status": "exempt",
      "note": "A personal retirement annuity held outside a business falls outside Saudi income tax on business activity.",
      "audit": "corroborated"
    },
    "government": {
      "status": "exempt",
      "note": "Ordinary government pension receipts are outside the general business-income tax scope.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "exempt",
      "note": "Ordinary occupational pension receipts are outside the general business-income tax scope.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "ZATCA — Income Tax Law taxpayer scope",
        "https://zatca.gov.sa/en/Pages/IncomeTax.aspx"
      ]
    ]
  },
  "Senegal": {
    "private": {
      "status": "taxable",
      "note": "A life annuity enters income after the 40% deduction, subject to the statutory minimum deduction.",
      "audit": "corroborated"
    },
    "government": {
      "status": "taxable",
      "note": "The pension deduction reduces taxable public retirement income by 40%, subject to the statutory minimum deduction.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "taxable",
      "note": "Employer pensions receive the pension deduction of 40%, subject to the statutory minimum deduction.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "Vie publique Sénégal — General Tax Code, Law 2012-31",
        "https://www.vie-publique.sn/docs/1d058251-97a1-4900-bade-27fe3af62dab/loi-2012-31-31-decembre-2012-portant-code-general-impots-republique-senegal.pdf"
      ],
      [
        "General Tax Code, pension and annuity provisions (2025 reproduction)",
        "https://avip.africa/sites/default/files/2026-07/Code%20g%C3%A9n%C3%A9ral%20des%20Imp%C3%B4ts%20CGI%202025.pdf#page=85"
      ],
      [
        "General Tax Code art. 164 — reproduced legislative text",
        "https://www.lexenegal.sn/code/code-general-impots/cgi-article-164"
      ],
      [
        "General Tax Code · pensions and life annuities · 1",
        "https://www.vie-publique.sn/docs/1d058251-97a1-4900-bade-27fe3af62dab/loi-2012-31-31-decembre-2012-portant-code-general-impots-republique-senegal.pdf#page=76"
      ],
      [
        "General Tax Code · pensions and life annuities · 2",
        "https://www.vie-publique.sn/pdf/budget/2024-loi-de-finances-annexes.pdf#page=15"
      ]
    ]
  },
  "Serbia": {
    "private": {
      "status": "mixed",
      "note": "For a voluntary fund balance converted directly into an insurance annuity, subtract the amount invested from insurance proceeds.",
      "audit": "corroborated"
    },
    "government": {
      "status": "relief",
      "note": "Article 9 exempts mandatory pension and disability insurance benefits, including military pensions.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "mixed",
      "note": "A voluntary fund annuity uses the invested balance as basis. Employer contribution relief alone does not exempt a cash distribution.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "Serbian Ministry of Finance — Personal Income Tax Law (unofficial consolidation)",
        "https://mfin.gov.rs/sr/propisi-1/zakon-o-porezu-na-dohodak-gradjana-1"
      ],
      [
        "Serbian Tax Administration — consolidated Personal Income Tax Law",
        "https://www.purs.gov.rs/upload/media/2025/11/24/760462/Law_on_personal_income_tax.pdf#page=1"
      ],
      [
        "Personal Income Tax Law · pension and insurance income · 1",
        "https://www.purs.gov.rs/upload/media/2025/11/24/760462/Law_on_personal_income_tax.pdf#page=4"
      ],
      [
        "Personal Income Tax Law · pension and insurance income · 2",
        "https://gs.gov.rs/extfile/sr/449/Zakon_o_porezu_na_dohodak_gradjana.pdf#page=29"
      ]
    ]
  },
  "Seychelles": {
    "private": {
      "status": "mixed",
      "note": "Employment pensions enter income unless exempt. The 2021 exemption excludes individually established plans. Tax on a standalone policy remains unconfirmed.",
      "audit": "provisional"
    },
    "government": {
      "status": "relief",
      "note": "The public pension exemption covers government and Seychelles Pension Fund benefits.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "relief",
      "note": "Monthly and lump-sum benefits are exempt when the employer established the scheme and contributed for the employee.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "Ministry of Finance — removal of tax on private pensions",
        "https://www.finance.gov.sc/blog/2021/07/29/government-removes-tax-on-private-pension/"
      ],
      [
        "Seychelles Revenue Commission — income tax and retirement pension",
        "https://src.gov.sc/income-and-non-monetary-benefits-tax/"
      ],
      [
        "Income Tax Act §§ 2–4 and S.I. 76 of 2021, sched. 2 ¶ 1(q) · 1",
        "https://www.src.gov.sc/wp-content/uploads/2022/12/SI-76-of-2021-Income-and-Non-Monetary-Benefits-Tax-Amendment-of-Second-Schedule-Regulations-2021.pdf#page=1"
      ],
      [
        "Income Tax Act §§ 2–4 and S.I. 76 of 2021, sched. 2 ¶ 1(q) · 2",
        "https://src.gov.sc/wp-content/uploads/2022/12/Income-Tax-Exempt-Emoluments-Brochure.pdf#page=2"
      ],
      [
        "Income Tax Act §§ 2–4 and S.I. 76 of 2021, sched. 2 ¶ 1(q) · 4",
        "https://src.gov.sc/wp-content/uploads/2022/12/Income-and-Non-Monetary-Benefits-Tax-Act-2010.pdf#page=8"
      ]
    ]
  },
  "Singapore": {
    "private": {
      "status": "mixed",
      "note": "IRAS excludes by default ordinary personal annuities including CPF LIFE payouts from income tax. Business/partnership annuities and Supplementary Retirement Scheme (SRS) withdrawals have separate rules; 50% or 100% of SRS withdrawals can be taxable.",
      "audit": "corroborated"
    },
    "government": {
      "status": "relief",
      "note": "Government statutory pension-scheme retirement benefits exempt.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "mixed",
      "note": "CPF/designated funds are exempt; approved occupational scheme benefits depend on accrual date and applicable rules. An employer-purchased annuity replacing pension or employment benefits is fully taxable under IRAS guidance; SRS withdrawals have separate rules.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "IRAS — retirement benefit treatment by plan",
        "https://www.iras.gov.sg/taxes/individual-income-tax/basics-of-individual-income-tax/what-is-taxable-what-is-not/employment-income/retirement-benefits/"
      ],
      [
        "IRAS — approved pension scheme income",
        "https://www.iras.gov.sg/taxes/individual-income-tax/basics-of-individual-income-tax/what-is-taxable-what-is-not/employment-income/pension"
      ],
      [
        "IRAS — ordinary, employer-purchased and SRS annuities",
        "https://www.iras.gov.sg/taxes/individual-income-tax/basics-of-individual-income-tax/what-is-taxable-what-is-not/annuity-(recurring-annual-payments)"
      ]
    ]
  },
  "Slovak Republic": {
    "private": {
      "status": "mixed",
      "note": "Supplementary pension benefits face withholding on the payment above contributions. Statutory social insurance uses a separate exemption.",
      "audit": "corroborated"
    },
    "government": {
      "status": "relief",
      "note": "Statutory social insurance pensions are exempt.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "mixed",
      "note": "Supplementary pension savings payouts face withholding on the taxable gain after contributions.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "Slov-Lex — Income Tax Act 595/2003, § 9",
        "https://www.slov-lex.sk/ezbierky/pravne-predpisy/SK/ZZ/2003/595/"
      ],
      [
        "Financial Administration — social-insurance pension exemption",
        "https://www.financnasprava.sk/sk/obcania/dane/dan-z-prijmov/obcania-sr-v-zahranici/_1"
      ],
      [
        "Financial Administration — pensioner filing rules",
        "https://www.financnasprava.sk/sk/obcania/dane/dan-z-prijmov/dochodcovia"
      ],
      [
        "Financial Administration · §§ 7, 9 · 1",
        "https://www.financnasprava.sk/_img/pfsedit/Dokumenty_PFS/Zverejnovanie_dok/Dane/Novinky_leg/Priame_dane_uct/2022/2022.047.22_10_DZPaU_2022_I.pdf#page=2"
      ]
    ]
  },
  "Slovenia": {
    "private": {
      "status": "mixed",
      "note": "Half a supplementary pension annuity enters the tax base. Check a standalone annuity separately.",
      "audit": "corroborated"
    },
    "government": {
      "status": "taxable",
      "note": "Ordinary mandatory pension income is reportable, with pension-related relief and allowances.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "mixed",
      "note": "The tax base includes 50% of a covered supplementary pension annuity. A lump sum follows separate rules.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "Financial Administration — employment and pension income",
        "https://www.fu.gov.si/davki_in_druge_dajatve/podrocja/dohodnina/dohodnina_dohodek_iz_zaposlitve"
      ],
      [
        "FURS — pension and supplemental annuity reporting",
        "https://www.fu.gov.si/zivljenjski_dogodki_prebivalci/prebivam_v_sloveniji_in_prejemam_pokojnino_iz_tujine"
      ],
      [
        "ZDoh-2 art. 42(3)",
        "https://pisrs.si/Pis.web/pregledPredpisa?d-49688-o=2&d-49688-s=2&print=1&sop=2006-01-5013"
      ]
    ]
  },
  "South Africa": {
    "private": {
      "status": "taxable",
      "note": "Retirement annuity and ordinary annuity income taxable by default; eligible lump sums use special cumulative tables.",
      "audit": "corroborated"
    },
    "government": {
      "status": "taxable",
      "note": "Government retirement pensions/annuities taxed by default with PAYE; specified social grants differ.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "mixed",
      "note": "Pension/provident fund periodic annuities taxable, retirement or withdrawal lump sums have separate rates and exemptions.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "SARS — tax and retirement",
        "https://www.sars.gov.za/individuals/tax-during-all-life-stages-and-events/tax-and-retirement/"
      ],
      [
        "SARS — taxation in South Africa",
        "https://www.sars.gov.za/wp-content/uploads/Ops/Guides/Legal-Pub-Guide-Gen01-Taxation-in-South-Africa.pdf"
      ]
    ]
  },
  "South Korea": {
    "private": {
      "status": "mixed",
      "note": "Above KRW 15 million of covered annual private pension income, choose aggregation or separate national tax at 15%. Separate deferred retirement pay.",
      "audit": "corroborated"
    },
    "government": {
      "status": "mixed",
      "note": "Public pension income attributable to post-2001 contributions taxable by default; specified benefits exempt.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "mixed",
      "note": "Retirement pension payments follow pension income or retirement income rules depending on payout form.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "NTS — public and private pension income computation",
        "https://www.nts.go.kr/nts/cm/cntnts/cntntsView.do?cntntsId=7885&mi=6605"
      ],
      [
        "NTS — pension income",
        "https://ems.nts.go.kr/nts/cm/cntnts/cntntsView.do?cntntsId=7889&mi=6453"
      ],
      [
        "National Tax Service · private pension income",
        "https://www.nts.go.kr/nts/cm/cntnts/cntntsView.do?cntntsId=7889&mi=6609"
      ]
    ]
  },
  "Spain": {
    "private": {
      "status": "mixed",
      "note": "Personal pension plan benefits taxable as employment income; life insurance annuities may follow investment-income rules.",
      "audit": "corroborated"
    },
    "government": {
      "status": "taxable",
      "note": "Public retirement pensions employment income by default, with specified disability exemptions.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "taxable",
      "note": "Domestic and eligible EU occupational pension plan benefits employment income by default; individual exclusions and lump-sum rules apply.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "AEAT — social provision system benefits",
        "https://sede.agenciatributaria.gob.es/Sede/ayuda/manuales-videos-folletos/manuales-practicos/irpf-2025/c03-rendimientos-trabajo/concepto/rendimientos-trabajo-expresa-disposicion-legal/a-prestaciones-derivadas-sistemas-prevision-social.html"
      ],
      [
        "AEAT — pension plan beneficiary taxation",
        "https://sede.agenciatributaria.gob.es/Sede/ayuda/manuales-videos-folletos/manuales-practicos/irpf-2025/c03-rendimientos-trabajo/individualizacion-rendimientos-trabajo.html"
      ]
    ]
  },
  "Sri Lanka": {
    "private": {
      "status": "mixed",
      "note": "The provident-fund exemption requires an approved or regulated fund. A personal annuity has no exemption under that rule alone.",
      "audit": "corroborated"
    },
    "government": {
      "status": "relief",
      "note": "Pensions paid by the Sri Lankan government or a government department are exempt.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "mixed",
      "note": "Approved or regulated provident-fund retirement benefits are exempt. For a pension fund or ETF, the cited exclusion covers investment income from April 1, 1987.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "Inland Revenue — 2025/26 individual return, exempt income annexure",
        "https://www.ird.gov.lk/en/Downloads/IT_Individuals_Doc/Guide_to_IIT_2526_E.pdf#page=112"
      ]
    ]
  },
  "Sweden": {
    "private": {
      "status": "taxable",
      "note": "Sweden taxes private pension insurance payments as earned income.",
      "audit": "corroborated"
    },
    "government": {
      "status": "taxable",
      "note": "State pension taxed by default as income with age-dependent basic deductions.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "taxable",
      "note": "Occupational pension taxed as income; multiple payer withholding can create underwithholding.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "Skatteverket — pension tax",
        "https://www.skatteverket.se/privat/skatter/arbeteochinkomst/sabeskattasdinpension"
      ],
      [
        "Skatteverket — private pension definition",
        "https://www4.skatteverket.se/rattsligvagledning/edition/2026.14/326259.html"
      ],
      [
        "Skatteverket · pension income",
        "https://www4.skatteverket.se/rattsligvagledning/374386.html"
      ]
    ]
  },
  "Switzerland": {
    "private": {
      "status": "mixed",
      "note": "Third-pillar pension income and capital differ. Pillar 3a capital attracts separate tax at withdrawal. Check the contract for pillar 3b.",
      "audit": "corroborated"
    },
    "government": {
      "status": "taxable",
      "note": "First-pillar OASI pension taxed by default as income; supplementary welfare benefits need separate review.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "mixed",
      "note": "Second-pillar occupational monthly pensions taxed as income; lump sums taxed separately.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "Swiss government — retirement income by pillar",
        "https://www.ch.ch/en/insurance/old-age-pension/retirement-income/"
      ],
      [
        "Swiss authorities · third pillar · 1",
        "https://www.ch.ch/de/versicherungen/altersvorsorge/das-alterseinkommen/"
      ],
      [
        "Swiss authorities · third pillar · 2",
        "https://www.ch.ch/en/taxes-and-finances/old-age-pension/3rd-pillar/"
      ]
    ]
  },
  "Taiwan": {
    "private": {
      "status": "mixed",
      "note": "Noninsurance old-age payments enter retirement income. The law also includes Labor Pension Act annuity insurance. Check other insurance separately.",
      "audit": "corroborated"
    },
    "government": {
      "status": "mixed",
      "note": "Lifetime public pensions use the periodic retirement allowance. A lump sum uses years of service.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "mixed",
      "note": "Labor pension annuity insurance counts as retirement income. Exclude previously taxed employee contributions and their earnings before applying payout allowances.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "National Taxation Bureau — pension taxable-income computation",
        "https://www.ntbt.gov.tw/english/singlehtml/745d73afa03148fea8b721bb9403238e?cntId=73357444819d477ca7ccf0c303c82fa9"
      ],
      [
        "Tax Bureau — withholding on retirement pay",
        "https://www.ntbt.gov.tw/english/multiplehtml/5c31910bdf4448b8a5193457d84e2cb3"
      ],
      [
        "Income Tax Act art. 14, category 9",
        "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0340003"
      ]
    ]
  },
  "Tajikistan": {
    "private": {
      "status": "mixed",
      "note": "Insurance pensions are exempt. For savings and repayment policies, article 189(13) protects amounts up to the individual’s payments.",
      "audit": "corroborated"
    },
    "government": {
      "status": "relief",
      "note": "Article 189(4) exempts state and insurance pensions.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "mixed",
      "note": "A pension for past employment enters income unless an exemption applies, including the state or insurance pension exclusion.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "Tax Committee — 2025 Tax Code, pension withholding agents",
        "https://andoz.tj/docs/kodex/Kodex_14_05_2025_Nav_ENG_en.pdf#page=146"
      ],
      [
        "Tax Code — personal income provisions",
        "https://andoz.tj/docs/kodex/Kodex_14_05_2025_Nav_ENG_en.pdf#page=115"
      ],
      [
        "Tax Code arts. 186, 189 · 1",
        "https://andoz.tj/docs/kodex/Kodex_14_05_2025_Nav_ENG_en.pdf#page=113"
      ],
      [
        "Tax Code arts. 186, 189 · 2",
        "https://andoz.tj/docs/kodex/Kodex_14_05_2025_Nav_ENG_en.pdf#page=116"
      ]
    ]
  },
  "Tanzania": {
    "private": {
      "status": "mixed",
      "note": "For an unapproved retirement fund, section 63 taxes the gain on the interest. A commuted approved pension has a separate calculation.",
      "audit": "corroborated"
    },
    "government": {
      "status": "mixed",
      "note": "Employment income includes retirement payments unless exempt. Apply the special computation to a taxable commuted approved pension.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "mixed",
      "note": "Identify fund approval and commutation first. Unapproved funds use the gain rule, while taxable commuted approved pensions have a special calculation.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "Income Tax Act, cap. 332 R.E. 2023, retirement payments",
        "https://www.trab.go.tz/uploads/documents/en-1776865642-THE%20INCOME%20TAX%20ACT.pdf#page=76"
      ],
      [
        "Income Tax Act — employment income",
        "https://www.trab.go.tz/uploads/documents/en-1776865642-THE%20INCOME%20TAX%20ACT.pdf#page=33"
      ]
    ]
  },
  "Thailand": {
    "private": {
      "status": "mixed",
      "note": "Section 42(13) exempts insurance proceeds. Determine whether the insurer pays a policy benefit or the former employer pays a pension.",
      "audit": "corroborated"
    },
    "government": {
      "status": "taxable",
      "note": "Section 40(1) includes pensions arising from public employment. Check any separate statutory benefit independently.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "mixed",
      "note": "Employer pension assessable by default; eligible provident-fund retirement installments/benefits can be exempt under specific age/service rules.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "Revenue Department — P.N.D.90 pension income",
        "https://www.rd.go.th/fileadmin/download/english_form/2025/PIT90_2568_eng_310368_02.pdf"
      ],
      [
        "Revenue Department — eligible provident fund retirement payments",
        "https://www.rd.go.th/65497.html"
      ],
      [
        "Revenue Code §§ 40(1), 42(13) · 1",
        "https://rd.go.th/english/37749.html"
      ],
      [
        "Revenue Code §§ 40(1), 42(13) · 2",
        "https://www.rd.go.th/38537.html"
      ]
    ]
  },
  "Trinidad and Tobago": {
    "private": {
      "status": "taxable",
      "note": "Section 5 includes annuities in income. Premium deductions do not shelter ordinary annuity payments.",
      "audit": "corroborated"
    },
    "government": {
      "status": "taxable",
      "note": "Public employment pensions enter income. Separate statutory social benefits from pay for past service.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "taxable",
      "note": "Include each former employer’s pension when calculating income. Allocate personal relief across payers.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "IRD — pensioner income tax and withholding",
        "https://www.ird.gov.tt/pensioner"
      ],
      [
        "Inland Revenue Division — Income Tax Act, ch. 75:01",
        "https://www.ird.gov.tt/Media/Default/IRDLegislation/Ch2024_75.01-Income-Tax-Act--2024.pdf#page=25"
      ],
      [
        "Income Tax Act § 5 and IRD pension guidance · 1",
        "https://www.ird.gov.tt/Media/Default/IRDLegislation/IncTaxandCorporationTaxActs.pdf#page=5"
      ],
      [
        "Income Tax Act § 5 and IRD pension guidance · 2",
        "https://www.ird.gov.tt/Media/Default/IRDForms/F-TD1--.pdf#page=3"
      ]
    ]
  },
  "Tunisia": {
    "private": {
      "status": "mixed",
      "note": "From January 1, 2027, deduct 30% of gross domestic life annuity income before tax.",
      "audit": "corroborated"
    },
    "government": {
      "status": "mixed",
      "note": "From January 1, 2027, the deduction for domestic public pensions rises from 25% to 30%.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "mixed",
      "note": "From January 1, 2027, deduct 30% of a domestic employer pension. A capital withdrawal is a separate payment.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "Finance Ministry — pension income deduction and tax rules",
        "https://www.finances.gov.tn/fr/apercu-general-sur-la-fiscalite"
      ],
      [
        "Finance Law 2026 art. 56 · 1",
        "https://www.finances.gov.tn/sites/default/files/2026-05/115725_0.pdf#page=14"
      ]
    ]
  },
  "Türkiye": {
    "private": {
      "status": "mixed",
      "note": "For BES payments, withholding applies to investment earnings. Participation period and retirement or early exit determine the rate.",
      "audit": "corroborated"
    },
    "government": {
      "status": "relief",
      "note": "Pensions paid by statutory retirement funds are exempt subject to statutory conditions.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "mixed",
      "note": "For employer-sponsored BES, separate investment earnings from principal. Apply the withholding rule for the member’s exit. Statutory pensions follow separate rules.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "Revenue Administration — pension exemption FAQ",
        "https://intvrg.gib.gov.tr/hazirbeyan/faqDiger.html"
      ],
      [
        "Revenue Administration — foundation pension exemption ruling",
        "https://gib.gov.tr/mevzuat/kanun/433/ozelge/21383"
      ],
      [
        "Revenue Administration · insurance and BES income · 1",
        "https://cdn.gib.gov.tr/api/gibportal-file/file/getFileResources?objectKey=arsiv%2Ffileadmin%2Fbeyannamerehberi%2F2026%2F2026_menkulsermayeiradi.pdf#page=8"
      ],
      [
        "Revenue Administration · insurance and BES income · 2",
        "https://gib.gov.tr/mevzuat/kanun/576/madde/12464"
      ]
    ]
  },
  "Turkmenistan": {
    "private": {
      "status": "relief",
      "note": "Nonstate pension insurance payments and interest on personal pension savings are excluded.",
      "audit": "corroborated"
    },
    "government": {
      "status": "relief",
      "note": "The exclusion covers pensions awarded under domestic pension law.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "relief",
      "note": "Relief covers statutory pensions and nonstate pension insurance benefits. A direct employer payment needs its own basis.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "Mejlis — Tax Code, official consolidated text, art. 187",
        "https://www.mejlis.gov.tm/single-code/10?lang=ru"
      ],
      [
        "Mejlis · personal income exclusions · 1",
        "https://www.mejlis.gov.tm/single-code/10?lang=tm"
      ],
      [
        "Mejlis · personal income exclusions · 2",
        "https://mejlis.gov.tm/single-code/10?lang=tm"
      ]
    ]
  },
  "Ukraine": {
    "private": {
      "status": "mixed",
      "note": "The withholding base is 60% for covered regular annuities, subject to statutory exceptions. Separate a surrender or lump sum.",
      "audit": "corroborated"
    },
    "government": {
      "status": "relief",
      "note": "Statutory pensions paid from the budget or Pension Fund fall under the public benefit exclusion.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "mixed",
      "note": "For a fixed-term pension from a nonstate fund, the withholding base is 60% absent an exception. Check one-time withdrawals separately.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "State Tax Service — Tax Code, Chapter IV",
        "https://tax.gov.ua/nk/rozdil-iv--podatok-na-dohodi-fizichnih-o/"
      ],
      [
        "STS — reporting of pension payment",
        "https://km.tax.gov.ua/media-ark/news-ark/996158.html"
      ],
      [
        "Tax Code §§ 165.1.1, 170.8 · 1",
        "https://www.tax.gov.ua/nk/rozdil-iv--podatok-na-dohodi-fizichnih-o/"
      ],
      [
        "Tax Code §§ 165.1.1, 170.8 · 2",
        "https://zir.tax.gov.ua/main/bz/view/?id=37067&src=ques"
      ]
    ]
  },
  "United Arab Emirates": {
    "private": {
      "status": "exempt",
      "note": "No general personal income tax on ordinary pension receipts in the selected jurisdiction. Other taxes, source-country withholding and residence eligibility are separate.",
      "audit": "corroborated"
    },
    "government": {
      "status": "exempt",
      "note": "No general personal income tax on ordinary pension receipts in the selected jurisdiction. Other taxes, source-country withholding and residence eligibility are separate.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "exempt",
      "note": "No general personal income tax on ordinary pension receipts in the selected jurisdiction. Other taxes, source-country withholding and residence eligibility are separate.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "UAE Government — individual income tax",
        "https://u.ae/en/information-and-services/finance-and-investment/taxation"
      ]
    ]
  },
  "United Kingdom": {
    "private": {
      "status": "mixed",
      "note": "Personal pension and pension-annuity income is taxable by default above applicable allowances; eligible pension lump sums can be partly tax-free. Eligible purchased life annuities have a separate calculated capital-element exemption.",
      "audit": "corroborated"
    },
    "government": {
      "status": "taxable",
      "note": "State pension and public-service pension income ordinarily taxable subject to personal allowance.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "mixed",
      "note": "Workplace pension regular payments taxable; eligible lump-sum portion can be tax-free.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "HMRC — state, private and workplace pensions",
        "https://www.gov.uk/tax-on-pension/taxed"
      ],
      [
        "HMRC — State Pension tax",
        "https://www.gov.uk/guidance/how-your-state-pension-is-taxed"
      ],
      [
        "HMRC — purchased life annuities, exempt capital element",
        "https://www.gov.uk/hmrc-internal-manuals/insurance-policyholder-taxation-manual/iptm4300"
      ],
      [
        "ITTOIA 2005, § 717 — purchased life annuity capital exemption",
        "https://www.legislation.gov.uk/ukpga/2005/5/section/717"
      ]
    ]
  },
  "Uruguay": {
    "private": {
      "status": "mixed",
      "note": "IASS covers domestic pension-type payments by resident institutions, including private providers. A transfer of covered account balances is distinct from a benefit.",
      "audit": "corroborated"
    },
    "government": {
      "status": "taxable",
      "note": "Uruguayan-source public retirement and survivor pensions subject to IASS above thresholds.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "taxable",
      "note": "Domestic private and public retirement institutions' pension benefits included in IASS.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "DGI — IASS pension tax and scope",
        "https://www.gub.uy/direccion-general-impositiva/comunicacion/publicaciones/impuesto-asistencia-seguridad-social-iass"
      ],
      [
        "BPS — IASS",
        "https://bps.gub.uy/18002/"
      ],
      [
        "IASS · domestic pension income",
        "https://www.impo.com.uy/bases/todgi-2023/12-2024?verOriginal=1#page=2"
      ]
    ]
  },
  "Uzbekistan": {
    "private": {
      "status": "relief",
      "note": "The individual accumulated pension system exempts interest and pension payouts. Check unrelated insurance contracts separately.",
      "audit": "corroborated"
    },
    "government": {
      "status": "relief",
      "note": "State pension payments under State Pension Law art. 67 are exempt from tax.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "relief",
      "note": "Employer contributions to the statutory accumulated system produce exempt pension payouts. A direct employer supplement requires separate review.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "State Pension Law, art. 67 — official legislation database",
        "https://lex.uz/ru/acts/112312?ONDATE=19.03.2024+00"
      ],
      [
        "Law 702-II on accumulated retirement pension provision — official legislation database",
        "https://www.lex.uz/docs/391377"
      ],
      [
        "Accumulated pension savings law · 1",
        "https://www.lex.uz/ru/docs/391377"
      ]
    ]
  },
  "Venezuela": {
    "private": {
      "status": "mixed",
      "note": "The exemption turns on retirement or disability. The fund’s own exemption does not protect every personal investment withdrawal.",
      "audit": "corroborated"
    },
    "government": {
      "status": "relief",
      "note": "Article 14(6) exempts retirement and disability pensions, including lawful transfers to heirs.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "relief",
      "note": "The exemption covers retirement and disability pensions. Separate severance and other employer payments.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "Income Tax Law art. 14(4), (6) — legislative text reproduction (official current copy not retrieved)",
        "https://docs.venezuela.justia.com/federales/leyes/ley-de-impuesto-sobre-la-renta.pdf#page=9"
      ],
      [
        "2015 Income Tax Law — legislative reproduction",
        "https://tugacetaoficial.com/leyes/ley-de-impuesto-sobre-la-renta-diciembre-2015/"
      ],
      [
        "Income Tax Law art. 14(4), (6) · 1",
        "https://www.cidtct.uc.edu.ve/wp-content/uploads/2025/05/Ley-Impuesto-Sobre-La-Renta.pdf#page=7"
      ]
    ]
  },
  "Vietnam": {
    "private": {
      "status": "relief",
      "note": "The exemption covers monthly and one-time benefits from voluntary and supplementary retirement funds.",
      "audit": "corroborated"
    },
    "government": {
      "status": "relief",
      "note": "Social Insurance Fund pension payments exempt under the 2026 consolidated PIT law.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "relief",
      "note": "Eligible supplementary pension-fund payments exempt; nonqualified employer distributions require classification.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "Government — consolidated PIT Law 192/2026 (Dec. 24, 2026)",
        "https://xaydungchinhsach.chinhphu.vn/van-ban-hop-nhat-so-192-2026-vbhn-lq-vpqh-luat-thue-thu-nhap-ca-nhan-119261224143324545.htm"
      ],
      [
        "Government — exempt income under Law 109/2025/QH15",
        "https://xaydungchinhsach.chinhphu.vn/thu-nhap-nao-duoc-mien-thue-thu-nhap-ca-nhan-119260327055922989.htm"
      ],
      [
        "Law 109/2025/QH15 · Ministry of Finance · 1",
        "https://nief.mof.gov.vn/tin-tuc/noi-dung-chinh-cua-luat-thue-thu-nhap-ca-nhan-so-109-2025-qh15-11929.html"
      ],
      [
        "Law 109/2025/QH15 · Ministry of Finance · 2",
        "https://thuathienhue.gdt.gov.vn/wps/wcm/connect/3d1d0410-9c6d-49f7-8a59-75927b836efd/253m-ndcp.signed.pdf?CACHEID=ROOTWORKSPACE3d1d0410-9c6d-49f7-8a59-75927b836efd&MOD=AJPERES#page=18"
      ]
    ]
  },
  "Zambia": {
    "private": {
      "status": "relief",
      "note": "Pension benefits within the constitutional definition are exempt. Ordinary investment withdrawals require separate classification.",
      "audit": "corroborated"
    },
    "government": {
      "status": "relief",
      "note": "The Constitution exempts public retirement benefits within its pension definition.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "relief",
      "note": "The exemption includes covered scheme pensions, lump sums and refunds of contributions.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "ZRA — taxation of pension benefits",
        "https://www.zra.org.zm/wp-content/uploads/2020/07/Pension-Benefits.pdf#page=2"
      ],
      [
        "ZRA — Practice Note 1/2020, § 27",
        "https://www.zra.org.zm/wp-content/uploads/2020/06/Practice-Note-Number-1-of-2020.pdf#page=65"
      ],
      [
        "Parliament of Zambia — Constitution (Amendment) Act 2016, art. 188(2)",
        "https://www.parliament.gov.zm/sites/default/files/documents/acts/Constitution%20of%20Zambia%20%20%28Amendment%29%2C%202016-Act%20No.%202.pdf"
      ],
      [
        "Constitution and ZRA pension guidance · 1",
        "https://www.parliament.gov.zm/sites/default/files/documents/acts/Constitution%20of%20Zambia%20%20%28Amendment%29%2C%202016-Act%20No.%202.pdf#page=72"
      ],
      [
        "Constitution and ZRA pension guidance · 2",
        "https://www.zra.org.zm/wp-content/uploads/2021/08/Pension-Benefits.pdf#page=2"
      ]
    ]
  },
  "Zimbabwe": {
    "private": {
      "status": "mixed",
      "note": "An eligible pension fund pension is exempt if the recipient attained age 55 before the assessment year began. Personal annuities outside eligible funds require separate treatment.",
      "audit": "corroborated"
    },
    "government": {
      "status": "mixed",
      "note": "ZIMRA grants the Consolidated Revenue Fund pension exemption only if the recipient attained age 55 before the assessment year began.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "mixed",
      "note": "A pension fund payout qualifies for the age-based pension exemption if the recipient attained age 55 before the assessment year began; earlier payments and ineligible plans differ.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "ZIMRA — tax concessions for elderly persons",
        "https://zimra.co.zw/domestic-taxes/individual/tax-concession-for-the-elderly"
      ]
    ]
  }
};
