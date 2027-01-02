// Local pension taxation research; category and source audit, December 29, 2026.
// Pension types: private = individually arranged; government = statutory/public service; occupational = employer-sponsored.
// Status concerns residence jurisdiction taxation of a locally earned and paid pension; audit indicates strength of independent evidence.
export const pensionSourceDate="December 29, 2026";
export const pensionFollowUpDate="December 30, 2026";
export const pensionTypes = {
  "Albania": {
    "private": {
      "status": "mixed",
      "note": "Law 76/2023 art. 158 sends regular monthly private-fund payments and lump-sum withdrawals before the two-year period in art. 75 to income-tax law. The provision alone establishes neither a full-distribution tax base nor a universal exemption; separately classify annuities.",
      "audit": "provisional"
    },
    "government": {
      "status": "relief",
      "note": "Mandatory social-insurance benefits are excluded under Income Tax Law 29/2023, art. 11; civil-service supplements need separate classification.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "mixed",
      "note": "Law 76/2023 art. 158 applies income-tax law to periodic private-fund payouts and specified early withdrawals, including eligible employer arrangements. Contribution relief in arts. 156–157 does not establish payout exemption.",
      "audit": "provisional"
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
      ]
    ]
  },
  "Algeria": {
    "private": {
      "status": "mixed",
      "note": "Life annuities connected to employment fall within IRG; personal insurance annuities require separate classification.",
      "audit": "provisional"
    },
    "government": {
      "status": "taxable",
      "note": "Public-service employment pensions fall within IRG, subject to statutory exemptions and allowances.",
      "audit": "provisional"
    },
    "occupational": {
      "status": "taxable",
      "note": "Employment pensions and annuities are taxable under CIDTA arts. 66–67, with deductions and withholding.",
      "audit": "provisional"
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
      ]
    ]
  },
  "Andorra": {
    "private": {
      "status": "mixed",
      "note": "Non-CASS retirement payments linked to employment are reduced by already-taxed or nondeducted contributions; personal annuity terms matter.",
      "audit": "provisional"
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
      ]
    ]
  },
  "Angola": {
    "private": {
      "status": "mixed",
      "note": "Tax Benefits Code, Law 8/22 art. 23(2)–(3): payments from qualifying pension and supplementary social-security schemes benefit from a 50% capital-application tax-rate reduction; refunds of beneficiaries’ own contributions are exempt. Other products require separate classification.",
      "audit": "corroborated"
    },
    "government": {
      "status": "relief",
      "note": "Compulsory social-security benefits paid by the National Social Security Institute are outside IRT (Code art. 2). Civil-service extras need review.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "mixed",
      "note": "Law 8/22 art. 23(2)–(3) reduces the capital-application tax rate by 50% on qualifying pension/supplementary social-security scheme payments, including specified disability and survivor benefits; refunds of beneficiaries’ own contributions are exempt.",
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
      "note": "Voluntary pension-component payments are excluded from the broad pension exemption and taxed at 10% under the cited rule.",
      "audit": "provisional"
    },
    "government": {
      "status": "relief",
      "note": "State and mandatory funded pensions are excluded from taxable income, art. 147.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "mixed",
      "note": "Mandatory funded pensions are exempt; voluntary pension payments funded by an employer are subject to the special 10% rule.",
      "audit": "provisional"
    },
    "sources": [
      [
        "Tax Code, art. 147",
        "https://arlis.am/en/acts/229632"
      ],
      [
        "Tax Code — voluntary pension taxation",
        "https://www.arlis.am/en/acts/231892"
      ]
    ]
  },
  "Australia": {
    "private": {
      "status": "mixed",
      "note": "Private super income streams from taxed funds can be tax-free from age 60; assess untaxed elements and annuity basis.",
      "audit": "provisional"
    },
    "government": {
      "status": "taxable",
      "note": "Age Pension is a taxable government benefit; government-service super can contain untaxed elements.",
      "audit": "provisional"
    },
    "occupational": {
      "status": "mixed",
      "note": "Employer super income streams from taxed funds can be tax-free after age 60; untaxed components differ.",
      "audit": "provisional"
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
      ]
    ]
  },
  "Austria": {
    "private": {
      "status": "mixed",
      "note": "Private and funded pension tax depends on previously taxed contributions and payout structure.",
      "audit": "provisional"
    },
    "government": {
      "status": "taxable",
      "note": "Statutory/social insurance and public-service pensions generally income-taxable.",
      "audit": "provisional"
    },
    "occupational": {
      "status": "mixed",
      "note": "Pensionskasse payments based on employer contributions generally taxable; employee-funded portion treated separately.",
      "audit": "provisional"
    },
    "sources": [
      [
        "Finance Ministry — Das Steuerbuch 2026, pension funds",
        "https://www.bmf.gv.at/dam/jcr%3A436f8c01-38e0-41bf-b904-c0e62a862bf1/251117_Steuerbuch2026_DE_BF.pdf#page=68"
      ],
      [
        "Government — pension taxation",
        "https://www.oesterreich.gv.at/de/themen/arbeit_beruf_und_pension/pension/Seite.270221"
      ]
    ]
  },
  "Azerbaijan": {
    "private": {
      "status": "taxable",
      "note": "Non-state pensions are separately taxable; do not assume state-pension exemption transfers to private annuities.",
      "audit": "provisional"
    },
    "government": {
      "status": "relief",
      "note": "State pensions are exempt under Tax Code art. 102.1.4.",
      "audit": "provisional"
    },
    "occupational": {
      "status": "mixed",
      "note": "Non-state employer-funded pensions fall under taxable pension rules unless a specific exemption applies.",
      "audit": "provisional"
    },
    "sources": [
      [
        "State Tax Service — Tax Code art. 102.1.4",
        "https://www.taxes.gov.az/uploads/2022/qeydiyyat/1-VM.pdf#page=139"
      ],
      [
        "State Tax Service — non-state pensions withholding (historical guidance; rate requires update)",
        "https://www.taxes.gov.az/uploads/2017/PV_new/en/omtv_4_en.pdf#page=1"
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
      "note": "No general personal income tax on ordinary pension receipts in the selected jurisdiction. Other taxes, source-country withholding and residence eligibility are separate.",
      "audit": "provisional"
    },
    "government": {
      "status": "exempt",
      "note": "No general personal income tax on ordinary pension receipts in the selected jurisdiction. Other taxes, source-country withholding and residence eligibility are separate.",
      "audit": "provisional"
    },
    "occupational": {
      "status": "exempt",
      "note": "No general personal income tax on ordinary pension receipts in the selected jurisdiction. Other taxes, source-country withholding and residence eligibility are separate.",
      "audit": "provisional"
    },
    "sources": [
      [
        "U.S. State Department — Bahrain official investment climate assessment (2024)",
        "https://2021-2025.state.gov/reports/2024-investment-climate-statements/bahrain/"
      ],
      [
        "PwC — 2026 personal income tax status (secondary cross-check)",
        "https://taxsummaries.pwc.com/bahrain/individual/taxes-on-personal-income"
      ]
    ]
  },
  "Bangladesh": {
    "private": {
      "status": "mixed",
      "note": "Approved pension fund payments benefit from an exemption; unapproved personal contracts need review.",
      "audit": "provisional"
    },
    "government": {
      "status": "relief",
      "note": "Government pension is exempt, subject to statutory conditions.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "mixed",
      "note": "Approved pension/superannuation fund benefits have specific exemptions; unapproved plans require separate tax computation.",
      "audit": "provisional"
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
      "note": "Pensions are taxable above applicable personal/pensioner allowances; confirm year and category.",
      "audit": "provisional"
    },
    "government": {
      "status": "mixed",
      "note": "Contributory pensioners can qualify for a higher allowance from income year 2025; additional income matters.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "mixed",
      "note": "Local and foreign pensions generally enter taxable income above applicable allowances.",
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
      ]
    ]
  },
  "Belarus": {
    "private": {
      "status": "mixed",
      "note": "Article 208(3) exempts statutory supplementary funded pensions; standalone private annuities require separate classification.",
      "audit": "provisional"
    },
    "government": {
      "status": "relief",
      "note": "Tax Code art. 208(3) exempts pensions under Belarusian or foreign legislation and specified civil-service benefits.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "mixed",
      "note": "Qualifying pensions under legislation and supplementary funded arrangements are exempt; retirement severance is a distinct category.",
      "audit": "provisional"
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
      ]
    ]
  },
  "Belgium": {
    "private": {
      "status": "mixed",
      "note": "Qualifying pension savings and long-term life insurance use separate anticipatory levies; tax depends on the product and payment conditions.",
      "audit": "provisional"
    },
    "government": {
      "status": "taxable",
      "note": "Statutory pensions enter income tax; payroll withholding and pension relief affect tax.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "mixed",
      "note": "Lump-sum tax depends on age and payment conditions. Direct employer-plan annuities are subject to progressive income tax; conversion of already-taxed net capital into an annuity generally attracts a separate investment-income levy (30% on 3% of net capital annually).",
      "audit": "provisional"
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
      "note": "Annuities generally enter income; exemption covers domestic pensions for past services, not every standalone personal annuity.",
      "audit": "provisional"
    },
    "government": {
      "status": "relief",
      "note": "Government of Belize pensions in respect of past services are specifically exempt.",
      "audit": "provisional"
    },
    "occupational": {
      "status": "relief",
      "note": "Pensions for past services paid by another Belize resident qualify for the statutory exemption; verify plan is within that definition.",
      "audit": "provisional"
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
      "note": "Benefits under the integrated pension system are excluded; individual annuities outside the statutory system need classification.",
      "audit": "provisional"
    },
    "government": {
      "status": "relief",
      "note": "Retirement pensions and statutory old-age benefits are outside RC-IVA under Decree 21531.",
      "audit": "provisional"
    },
    "occupational": {
      "status": "relief",
      "note": "Qualifying retirement and pension benefits under Law 065 and implementing rules are exempt; independent savings products differ.",
      "audit": "provisional"
    },
    "sources": [
      [
        "National Tax Service — consolidated Law 843 / RC-IVA decree",
        "https://www.impuestos.gob.bo/wp-content/uploads/2026/11/1.-LEY-N%C2%B0-843-10-26.pdf#page=84"
      ],
      [
        "National Tax Service — statutory pension benefits",
        "https://www.impuestos.gob.bo/wp-content/uploads/2026/06/LEY-N%C2%B0-843-05-26.pdf#page=77"
      ]
    ]
  },
  "Bosnia and Herzegovina": {
    "private": {
      "status": "mixed",
      "note": "Federation law treats voluntary additional pension insurance capital under special income rules; entity and product matter.",
      "audit": "provisional"
    },
    "government": {
      "status": "mixed",
      "note": "Federation income-tax law art. 5(2) and Brčko District income-tax law art. 6(b) exclude residents’ pensions earned domestically or abroad; the current Republika Srpska rule remains independently unverified. Check the applicable entity.",
      "audit": "provisional"
    },
    "occupational": {
      "status": "mixed",
      "note": "Federation and Brčko resident pension exclusions can apply; voluntary insurance capital may have different treatment. Republika Srpska and the actual product require verification.",
      "audit": "provisional"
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
      ]
    ]
  },
  "Botswana": {
    "private": {
      "status": "mixed",
      "note": "Approved annuities/commutations qualify for limited statutory exemptions; periodic payments outside these may be taxable.",
      "audit": "provisional"
    },
    "government": {
      "status": "mixed",
      "note": "Pensions Act relief and government social welfare allowances are excluded to the stated extent.",
      "audit": "provisional"
    },
    "occupational": {
      "status": "mixed",
      "note": "Approved fund status and specific commutation/annuity exemptions determine taxable payments; fund-level exemption is not a blanket payout exemption.",
      "audit": "provisional"
    },
    "sources": [
      [
        "BURS — 2026 Income Tax Act, pension commutation exemptions",
        "https://burs.org.bw/index.php/tax/tax-laws-2026?download=954%3Aincome-tax-act-amendment-2026#page=102"
      ],
      [
        "BURS — Pensions Act exemptions",
        "https://burs.org.bw/index.php/tax/tax-laws-2026?download=954%3Aincome-tax-act-amendment-2026#page=101"
      ]
    ]
  },
  "Brazil": {
    "private": {
      "status": "mixed",
      "note": "PGBL generally taxes full benefit; VGBL generally taxes growth, with elected tax regime.",
      "audit": "provisional"
    },
    "government": {
      "status": "mixed",
      "note": "Government/statutory retirement income taxable subject to age-65 capped exemption and other rules.",
      "audit": "provisional"
    },
    "occupational": {
      "status": "mixed",
      "note": "Supplementary pension benefits subject to tax based on plan and elected regime; qualifying age-based relief can apply.",
      "audit": "provisional"
    },
    "sources": [
      [
        "Receita Federal — 2026 income tax guide, PGBL/VGBL",
        "https://www.gov.br/receitafederal/pt-br/centrais-de-conteudo/publicacoes/perguntas-e-respostas/dirpf/p-r-irpf-2026-v1-00-2026-04-23.pdf#page=106"
      ],
      [
        "Receita Federal — age-65 exemption",
        "https://www.gov.br/receitafederal/pt-br/assuntos/meu-imposto-de-renda/preenchimento/isencao65"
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
      "note": "Qualifying voluntary insurance pensions are tax-exempt under art. 13; early surrender or nonqualifying contracts differ.",
      "audit": "provisional"
    },
    "government": {
      "status": "relief",
      "note": "Mandatory social-insurance pension income is exempt.",
      "audit": "provisional"
    },
    "occupational": {
      "status": "relief",
      "note": "Qualifying mandatory and voluntary pension-insurance payments are exempt; verify whether the employer scheme meets those provisions.",
      "audit": "provisional"
    },
    "sources": [
      [
        "National Revenue Agency — pension/insurance exemption, art. 13",
        "https://nra.bg/wps/portal/nra/taxes/godishen-danak-varhu-dohdite/pensii"
      ]
    ]
  },
  "Cambodia": {
    "private": {
      "status": "unknown",
      "note": "Private annuity payout rules remain unresolved. Prakas 575 arts. 7–8 concerns conditional salary-tax treatment of employment-related pension benefits; Prakas 192 concerns trusts. Neither establishes a blanket exemption for private annuity receipts. Verify contract, payer withholding and beneficiary tax.",
      "audit": "unresolved"
    },
    "government": {
      "status": "unknown",
      "note": "The Royal Government's social protection framework reports the Circular 002 exemption for workers' social-security benefits, but identifies uncertainty for other groups. Sub-Decree 59 (1997), arts. 1–4 establishes monthly civil-service retirement benefits, but entitlement is not a tax exemption. Verify current public-service payout taxation separately from NSSF benefits.",
      "audit": "unresolved"
    },
    "occupational": {
      "status": "unknown",
      "note": "The cited Prakas 575 addresses conditional employment salary taxation; the social-protection framework reports the historical Circular 002 treatment of employee social-security benefits. Neither independently establishes the current recipient-level treatment of stand-alone workplace pension payouts. Confirm NSSF and other arrangements separately.",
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
      ]
    ]
  },
  "Canada": {
    "private": {
      "status": "taxable",
      "note": "Annuities and RRIF/registered plan payments generally reportable; tax-free savings products differ.",
      "audit": "corroborated"
    },
    "government": {
      "status": "taxable",
      "note": "CPP/QPP, OAS and civil-service pension amounts generally taxable; applicable credits and recovery rules apply.",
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
      "note": "Employer-linked pension payments generally enter second-category tax; APV early withdrawal rules differ.",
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
      "note": "Voluntary pension savings have qualification and holding-period rules under art. 126-1; early nonqualifying withdrawal can be taxable.",
      "audit": "provisional"
    },
    "government": {
      "status": "mixed",
      "note": "Qualifying old-age, survivor and disability pensions receive capped exemption under art. 206(5).",
      "audit": "provisional"
    },
    "occupational": {
      "status": "mixed",
      "note": "Qualifying pension benefits receive statutory capped exemption; voluntary employer contributions have separate conditions.",
      "audit": "provisional"
    },
    "sources": [
      [
        "DIAN — pension exemption return instructions",
        "https://www.dian.gov.co/normatividad/Normatividad/Resoluci%C3%B3n%20000120%20de%2031-07-2024.pdf"
      ],
      [
        "Law 1607/2012 — voluntary pension funds, art. 126-1",
        "https://normograma.dian.gov.co/dian/compilacion/docs/ley_1607_2012.htm"
      ]
    ]
  },
  "Costa Rica": {
    "private": {
      "status": "mixed",
      "note": "Voluntary supplementary (third-pillar) pension benefits have plan-specific tax treatment under Law 7983; personal annuities outside a qualifying regime require review.",
      "audit": "provisional"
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
      ]
    ]
  },
  "Cyprus": {
    "private": {
      "status": "mixed",
      "note": "Approved pension/insurance capital sums and lump sums can be exempt; regular pension payments have different rules.",
      "audit": "provisional"
    },
    "government": {
      "status": "mixed",
      "note": "Domestic regular pensions enter taxable income; widows' pensions have an alternative regime, and government lump sums need separate treatment.",
      "audit": "provisional"
    },
    "occupational": {
      "status": "mixed",
      "note": "Domestic occupational periodic pensions are reportable; approved fund retirement lump sums can be exempt.",
      "audit": "provisional"
    },
    "sources": [
      [
        "Tax Department — 2025 individual tax return guide, pensions and approved funds",
        "https://www.gov.cy/media/sites/167/2026/06/Guide-for-completion-of-tax-return-2025.pdf"
      ],
      [
        "CyLaw — Income Tax Law 118(I)/2002, § 8, exemptions",
        "https://cylaw.org/nomoi/enop/ind/2002_1_118/section-sc83db2317-eab7-158b-ebde-c33b848e8709-ai7d280d62-8ce6-33fa-235a-819ed81e87ab.html"
      ]
    ]
  },
  "Czech Republic": {
    "private": {
      "status": "mixed",
      "note": "Qualifying state-supported supplementary pension benefits can be exempt, depending on payment form and duration.",
      "audit": "provisional"
    },
    "government": {
      "status": "mixed",
      "note": "Regular statutory pension is exempt up to 36 times the applicable monthly minimum wage; excess is reportable.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "mixed",
      "note": "Supplementary pension arrangements have payment-specific exemptions, including qualifying long-duration or lifetime annuities.",
      "audit": "provisional"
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
      "note": "Aldersopsparing payout is tax-free, while deductible ratepension/lifetime annuities generally taxable.",
      "audit": "corroborated"
    },
    "government": {
      "status": "taxable",
      "note": "Public pensions generally subject to income tax and allowances.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "taxable",
      "note": "Periodic employer pension and deductible fixed-term arrangements generally taxable; nondeducted contributions and special lump sums differ.",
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
      "note": "Qualifying Law 87-01 pension-system payments are tax-exempt; standalone annuities outside the system need review.",
      "audit": "provisional"
    },
    "government": {
      "status": "relief",
      "note": "State-awarded pensions receive the exemption described by DGII.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "relief",
      "note": "Pensions in the statutory individual-account system are tax-exempt; employer extras require classification.",
      "audit": "provisional"
    },
    "sources": [
      [
        "DGII — ruling on government pensions",
        "https://dgii.gov.do/legislacion/consultas/Consultas%20Tecnicas%202024/Septiembre/Consulta%203-Retenci%C3%B3n%20ISR%20pensi%C3%B3n%20otorgada%20por%20el%20estado.pdf#page=1"
      ],
      [
        "Superintendency of Pensions — pension exemption",
        "https://sipen.gob.do/index.php/noticias/las-pensiones-son-inembargables-y-exentas-de-impuestos"
      ]
    ]
  },
  "Ecuador": {
    "private": {
      "status": "unknown",
      "note": "LRTI art. 9 exempts specified statutory retirement benefits and employer retirement pensions; art. 9(16) exempts insurance indemnities except lost-profit compensation. An ordinary private annuity is not automatically an indemnity. Classify the contract, return of capital and taxable earnings; payout-specific exemption remains unverified.",
      "audit": "unresolved"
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
      ]
    ]
  },
  "Egypt": {
    "private": {
      "status": "mixed",
      "note": "Pensions qualifying under the income-tax law are exempt; private annuity products outside qualifying pension arrangements require review.",
      "audit": "provisional"
    },
    "government": {
      "status": "relief",
      "note": "Statutory pensions are excluded under Income Tax Law 91/2005, subject to conditions.",
      "audit": "provisional"
    },
    "occupational": {
      "status": "mixed",
      "note": "Qualifying pension and end-of-service benefits are exempt; separately taxable unqualified deferred compensation needs review.",
      "audit": "provisional"
    },
    "sources": [
      [
        "Egyptian Tax Authority — Income Tax Law No. 91 of 2005, art. 12",
        "https://eta.gov.eg/sites/default/files/2024-03/law_no.91-2005.pdf"
      ],
      [
        "Income Tax Law 91/2005 art. 12 — reproduced English translation (indexed)",
        "https://www.a-tla.org/sites/default/files/2026-04/Egypt%20-%20Law%20No.%2091-2005%20Income%20Tax%20Law%20ENGLISH.pdf#page=14"
      ]
    ]
  },
  "El Salvador": {
    "private": {
      "status": "mixed",
      "note": "Retirement system benefits and qualifying retirement indemnities receive specific exclusions; standalone annuities need review.",
      "audit": "provisional"
    },
    "government": {
      "status": "mixed",
      "note": "Statutory retirement benefits and qualifying retirement payments are subject to specific non-taxable-income provisions; confirm plan.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "mixed",
      "note": "Art. 4 exempts qualifying retirement compensation; distinguish periodic pension payment from employment severance.",
      "audit": "provisional"
    },
    "sources": [
      [
        "Income Tax Law — art. 4 non-taxable income",
        "https://transparencia.mh.gob.sv/downloads/pdf/DC5101_19_Ley_de_Impuesto_sobre_la_Renta.pdf#page=5"
      ],
      [
        "Legislative Assembly — Integral Pension System Law",
        "https://www.asamblea.gob.sv/leyes-y-decretos/view/5340"
      ]
    ]
  },
  "Estonia": {
    "private": {
      "status": "mixed",
      "note": "Third-pillar retirement payouts can be tax-free, reduced-rate or ordinarily taxed based on age, duration and payment type.",
      "audit": "provisional"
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
      "status": "mixed",
      "note": "Pensions from approved funds are exempt; approval of other personal annuities must be established.",
      "audit": "provisional"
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
      "note": "Employment-related pension income generally taxed as earned income; plan-specific exceptions apply.",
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
      "note": "PER annuity and capital benefits differ by underlying contributions and deductions; annuities generally taxable subject to rules.",
      "audit": "provisional"
    },
    "government": {
      "status": "taxable",
      "note": "Statutory and civil-service retirement pensions generally taxable; allowances and exemptions apply.",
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
      ]
    ]
  },
  "Georgia": {
    "private": {
      "status": "mixed",
      "note": "Tax Code art. 82(1)(b⁴) exempts qualifying voluntary private-pension benefits and scheduled withdrawals or annuities on retirement or disability. Early withdrawals outside statutory conditions and certain lump sums, including previously privileged contributions, can be taxable; standalone products differ.",
      "audit": "corroborated"
    },
    "government": {
      "status": "relief",
      "note": "State pensions and state compensation are exempt.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "relief",
      "note": "Tax Code art. 82(1)(b³) exempts qualifying statutory funded-pension contributions, accrued benefits and payout assets under Funded Pension Law arts. 32–34(3). Excess or erroneous contributions, specified scheme withdrawals and permanent departure can be taxable. Voluntary private schemes follow art. 82(1)(b⁴).",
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
      "note": "Private annuity taxation depends on product, e.g. Riester, Rürup, insurance annuity and after-tax contribution basis.",
      "audit": "provisional"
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
      "note": "Private annuity and individual insurance payouts must be classified; general pensions enter tax, occupational products have special rules.",
      "audit": "provisional"
    },
    "government": {
      "status": "taxable",
      "note": "Ordinary pensions enter the employment/pension income schedule; disability and other exemptions may apply.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "mixed",
      "note": "Employment pensions generally taxable; occupational fund or group insurance special tax rules should be checked separately.",
      "audit": "provisional"
    },
    "sources": [
      [
        "AADE — income categories and pensions, ITC art. 14",
        "https://www.aade.gr/en/greeks-abroad-non-residents/income-taxation/income-categories-and-income-taxation-greece"
      ]
    ]
  },
  "Guatemala": {
    "private": {
      "status": "mixed",
      "note": "Tax Update Law, Decree 10-2012 art. 84: lifetime or fixed-term annuities from invested capital and insurance contracts generally constitute taxable movable-capital income; employment pensions follow different rules.",
      "audit": "provisional"
    },
    "government": {
      "status": "relief",
      "note": "Government employment pensions and survivor pensions are domestic-source but excluded from employment taxation under the cited regulation.",
      "audit": "provisional"
    },
    "occupational": {
      "status": "relief",
      "note": "Domestic employment pensions and survivor benefits are excluded from income tax under the cited employment-income regulation.",
      "audit": "provisional"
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
      ]
    ]
  },
  "Guernsey": {
    "private": {
      "status": "mixed",
      "note": "Approved pension schemes have a statutory tax-free lump-sum limit; tax on other personal pension income requires scheme verification.",
      "audit": "provisional"
    },
    "government": {
      "status": "taxable",
      "note": "The Policy & Resources Committee includes States pensions in taxable income (2026 parliamentary answer); liability depends on personal allowances.",
      "audit": "provisional"
    },
    "occupational": {
      "status": "mixed",
      "note": "Approved retirement scheme lump sums qualify for limited exclusion; recurring occupational pension tax requires the scheme rules.",
      "audit": "provisional"
    },
    "sources": [
      [
        "States of Deliberation — 2026 budget, pension lump-sum limit",
        "https://statesvoting-records.gov.gg/Propositions/Details/2413"
      ],
      [
        "Policy & Resources Committee — 2026 parliamentary answer on taxable pensions",
        "https://parliament.gg/parliamentary-business/assets/questions/2026-17#page=1"
      ]
    ]
  },
  "Guyana": {
    "private": {
      "status": "mixed",
      "note": "Annuities out of superannuation funds are exempt; other charges or annuities are general income.",
      "audit": "provisional"
    },
    "government": {
      "status": "relief",
      "note": "Government employment pensions/gratuities in lieu of pensions are exempt.",
      "audit": "provisional"
    },
    "occupational": {
      "status": "mixed",
      "note": "Superannuation fund annuities qualify for exemption; other pension arrangements require classification.",
      "audit": "provisional"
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
      "status": "mixed",
      "note": "Retirement pensions are excluded; standalone investment annuities and unapproved plans require classification.",
      "audit": "provisional"
    },
    "government": {
      "status": "relief",
      "note": "Retirement pensions and survivor pensions are exempt under the return guidance.",
      "audit": "provisional"
    },
    "occupational": {
      "status": "relief",
      "note": "Retirement/pension benefits qualify for the exclusion; local social-protection fund investment income has its own rule.",
      "audit": "provisional"
    },
    "sources": [
      [
        "SAR — individual income tax instructions, Form 102",
        "https://www.sar.gob.hn/download/ayuda-declaracion-jurada-impuesto-sobre-la-renta-102/"
      ]
    ]
  },
  "Hong Kong": {
    "private": {
      "status": "mixed",
      "note": "Personal annuities/insurance outside employment may fall outside salaries tax; confirm income classification.",
      "audit": "provisional"
    },
    "government": {
      "status": "taxable",
      "note": "Hong Kong pension from past employment can be subject to salaries tax; specific exclusions apply.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "mixed",
      "note": "Qualifying MPF and recognized scheme withdrawals have exemptions; voluntary/employer contributions and withdrawal grounds affect treatment.",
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
      ]
    ]
  },
  "Hungary": {
    "private": {
      "status": "mixed",
      "note": "Voluntary pension fund payouts can be tax-exempt or taxed as other income depending on eligibility and waiting period.",
      "audit": "provisional"
    },
    "government": {
      "status": "relief",
      "note": "Ordinary retirement pensions are exempt under the Hungarian PIT regime.",
      "audit": "provisional"
    },
    "occupational": {
      "status": "mixed",
      "note": "Qualifying pension fund payments can be exempt; nonqualifying payments remain subject to tax.",
      "audit": "provisional"
    },
    "sources": [
      [
        "NAV — tax-exempt income FAQ",
        "https://nav.gov.hu/ado/szja/gyakori-kerdesek-es-valaszok-az-szja-bevallasrol/adomentes-illetve-a-jovedelembe-be-nem-szamito-bevetelek"
      ],
      [
        "NAV — voluntary pension fund non-exempt payouts (historical instructions)",
        "https://nav.gov.hu/pfile/file?path=%2Fnyomtatvanyok%2Fletoltesek%2Fnyomtatvanykitolto_programok%2Fnyomtatvanykitolto_programok_nav%2F19SZJA%2F19SZJA_kitoltesi_utmutato.pdf#page=40"
      ]
    ]
  },
  "Iceland": {
    "private": {
      "status": "taxable",
      "note": "Personal pension savings paid out generally enter taxable income; specific deductions may apply.",
      "audit": "provisional"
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
      ]
    ]
  },
  "India": {
    "private": {
      "status": "mixed",
      "note": "Personal annuity and NPS payments are subject to product-specific rules; annuity income generally taxable, with qualifying lump-sum relief.",
      "audit": "provisional"
    },
    "government": {
      "status": "mixed",
      "note": "Uncommuted government pension taxable as salary; qualifying commuted government pension is exempt.",
      "audit": "provisional"
    },
    "occupational": {
      "status": "mixed",
      "note": "Periodic former-employer pension taxable as salary; commuted private-employer pension gets partial exemption based on gratuity.",
      "audit": "provisional"
    },
    "sources": [
      [
        "Income Tax Department — income from pension",
        "https://www.incometaxindia.gov.in/en/income-from-pension"
      ],
      [
        "Income Tax Department — retirement benefits guide",
        "https://wmstatic-prd.incometaxindia.gov.in/documents/20117/42998/Taxability-of-Retirement-Benefits_2026-01-21_01-10-42_0987e0_en.pdf/b4665c5f-bda3-d756-8f54-3cdd918aa89f?t=1774017110459&version=1.0#page=2"
      ]
    ]
  },
  "Indonesia": {
    "private": {
      "status": "mixed",
      "note": "Personal retirement-fund payments require plan classification; periodic retirement income can be taxed.",
      "audit": "provisional"
    },
    "government": {
      "status": "taxable",
      "note": "Periodic pensions enter PPh 21 calculation net of retirement expense allowance; special one-time payout rules differ.",
      "audit": "provisional"
    },
    "occupational": {
      "status": "taxable",
      "note": "Periodic employer pension payments are subject to PPh 21; lump-sum rules differ.",
      "audit": "provisional"
    },
    "sources": [
      [
        "Ministry of Finance — Regulation 168/2023 on Article 21 withholding",
        "https://jdih.kemenkeu.go.id/api/download/e60a82e0-b218-40f5-9d18-b924aa1e11ce/2023pmkeuangan168.pdf"
      ],
      [
        "Directorate General of Taxes — PPh 21 withholding guide",
        "https://www.pajak.go.id/sites/default/files/2024-01/Buku%20Cermat%20Pemotongan%20PPh%20Pasal%2021_0.pdf#page=83"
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
      "note": "State pension and public-service pension income generally taxable; social welfare pension may be paid without withholding.",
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
      "note": "Approved personal pension schemes have scheme-specific tax-free cash and taxable benefit rules.",
      "audit": "provisional"
    },
    "government": {
      "status": "taxable",
      "note": "Manx state retirement pension is relevant to the recipient's tax code; total taxable income and allowances determine tax.",
      "audit": "provisional"
    },
    "occupational": {
      "status": "taxable",
      "note": "Manx occupational pension is treated like employment income for withholding via tax code.",
      "audit": "provisional"
    },
    "sources": [
      [
        "Isle of Man Government — pension legislative status",
        "https://www.gov.im/categories/tax-vat-and-your-money/income-tax-and-national-insurance/pensions/pensions-general-information/?iomg-device=Desktop"
      ],
      [
        "Income Tax Division — retirement",
        "https://www.gov.im/categories/tax-vat-and-your-money/income-tax-and-national-insurance/individuals/residents/retirement/"
      ]
    ]
  },
  "Israel": {
    "private": {
      "status": "mixed",
      "note": "Qualifying pension/capitalization exemption under § 9A depends on age, recognized plan and previously used tax benefits.",
      "audit": "provisional"
    },
    "government": {
      "status": "mixed",
      "note": "National Insurance senior citizen benefit is not subject to income-tax withholding; qualifying civil-service pensions follow § 9A exemption rules.",
      "audit": "provisional"
    },
    "occupational": {
      "status": "mixed",
      "note": "Recognized employment pensions are taxable subject to qualifying pension exemption and ceiling under § 9A.",
      "audit": "provisional"
    },
    "sources": [
      [
        "Israel Tax Authority — 2026 pension exemption under § 9A",
        "https://www.gov.il/BlobFolder/dynamiccollectorresultitem/employers-info-020226-1/he/IncomeTax_employers-info-020226-1.pdf#page=1"
      ],
      [
        "Government — senior citizen National Insurance pension",
        "https://www.gov.il/BlobFolder/generalpage/education_and_welfare_tuota/he/BituachLeumi_en.pdf#page=29"
      ]
    ]
  },
  "Italy": {
    "private": {
      "status": "mixed",
      "note": "Supplementary individual pension benefits require separate regime from ordinary IRPEF pension income; contribution and plan timing matter.",
      "audit": "provisional"
    },
    "government": {
      "status": "taxable",
      "note": "Public and statutory pensions generally taxable under IRPEF employment-income provisions.",
      "audit": "provisional"
    },
    "occupational": {
      "status": "mixed",
      "note": "Occupational pensions generally taxable; supplementary pension plan benefits may have special tax rules.",
      "audit": "provisional"
    },
    "sources": [
      [
        "Agenzia Entrate — IRPEF",
        "https://agenziaentrate.gov.it/portale/imposta-sul-reddito-delle-persone-fisiche-irpef-/infogen-imposta-sul-reddito-delle-persone-fisiche-irpef-"
      ],
      [
        "Agenzia Entrate — 2026 taxpayer instructions, public/private pension distinctions",
        "https://infoprecompilata.agenziaentrate.gov.it/portale/documents/10180/1822131/PF1_istruzioni_2026.pdf/1c12a5e2-2697-10d3-c6f1-d1447d87ae5a?version=1.0#page=175"
      ]
    ]
  },
  "Jamaica": {
    "private": {
      "status": "mixed",
      "note": "Approved superannuation pensions qualify for pension-specific allowances; unapproved personal products require review.",
      "audit": "provisional"
    },
    "government": {
      "status": "mixed",
      "note": "Government pension recipients may qualify for pension exemptions and other tax relief; determine applicable rate.",
      "audit": "provisional"
    },
    "occupational": {
      "status": "mixed",
      "note": "Approved statutory or superannuation pensions have specific tax relief; payments above allowances can be taxed.",
      "audit": "provisional"
    },
    "sources": [
      [
        "Accountant General — pension administration and tax",
        "https://www.treasury.gov.jm/service/pension-administration/"
      ],
      [
        "Jamaica Information Service — pension tax relief (historical; thresholds require update)",
        "https://jis.gov.jm/tax-relief-for-pensioners/"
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
      "note": "Personal pensions are generally taxable; approved lump sums can receive limited exemption.",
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
      "status": "mixed",
      "note": "Unified Accumulative Pension Fund payments to residents exempt from withholding from 2026; separate private products need review.",
      "audit": "provisional"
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
      ]
    ]
  },
  "Kenya": {
    "private": {
      "status": "mixed",
      "note": "Income Tax Act, First Schedule para. 53 exempts qualifying registered individual retirement fund and retirement annuity benefits, subject to scheme and statutory conditions. Ill-health early withdrawals, withdrawals after 20 years of membership and death benefits also qualify; other products and nonqualifying distributions need review.",
      "audit": "corroborated"
    },
    "government": {
      "status": "relief",
      "note": "Income Tax Act § 8(10) and First Schedule para. 53 (as amended through 2026): public pension scheme and NSSF benefits at the retirement age specified by scheme rules are exempt. The paragraph also covers qualifying early ill-health/20-year withdrawals, gratuities, pension-scheme allowances, retirement annuities and death benefits.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "relief",
      "note": "Income Tax Act, First Schedule para. 53 (as amended through 2026): registered pension/provident benefits at the scheme’s retirement age are exempt, with statutory relief for qualifying ill-health/20-year withdrawals, gratuities, pension-scheme allowances, retirement annuities and death benefits. Check registration and payment type.",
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
      "note": "Private savings or pension fund lump sums need classification; fund pension payments enter the tax rules.",
      "audit": "provisional"
    },
    "government": {
      "status": "taxable",
      "note": "Government pension paid to a former employee is included under pension tax rules; distinguish exempt social benefits.",
      "audit": "provisional"
    },
    "occupational": {
      "status": "mixed",
      "note": "Kosovo Pension Fund payments and lump sums have specified taxation and withholding; confirm current rate and payment form.",
      "audit": "provisional"
    },
    "sources": [
      [
        "Law 05/L-028 on Personal Income Tax",
        "https://www.atk-ks.org/wp-content/uploads/2017/07/LAW_NO._05_L_-028__ON_PERSONAL_INCOME_TAX.pdf#page=12"
      ],
      [
        "Tax Administration — tax treatment of lump-sum pensions (earlier guidance)",
        "https://www.atk-ks.org/wp-content/uploads/2017/08/Sh_P_Menyra_Tatuarjes_pensioneve_ENGLISH.pdf#page=1"
      ]
    ]
  },
  "Kuwait": {
    "private": {
      "status": "exempt",
      "note": "No general personal income tax on ordinary pension receipts in the selected jurisdiction. Other taxes, source-country withholding and residence eligibility are separate.",
      "audit": "provisional"
    },
    "government": {
      "status": "exempt",
      "note": "No general personal income tax on ordinary pension receipts in the selected jurisdiction. Other taxes, source-country withholding and residence eligibility are separate.",
      "audit": "provisional"
    },
    "occupational": {
      "status": "exempt",
      "note": "No general personal income tax on ordinary pension receipts in the selected jurisdiction. Other taxes, source-country withholding and residence eligibility are separate.",
      "audit": "provisional"
    },
    "sources": [
      [
        "Kuwait Direct Investment Promotion Authority — no personal income tax",
        "https://kdipa.gov.kw/wp-content/uploads/2025/11/Invest-in-Kuwait-Brochure-November-2025-1.pdf#page=12"
      ]
    ]
  },
  "Kyrgyzstan": {
    "private": {
      "status": "unknown",
      "note": "Tax Code art. 189(1)(10) includes pensions in annual income; art. 191(3)(2) exempts pensions established by Kyrgyz legislation, and art. 191(3)(11) exempts specified personal insurance refunds, surrender amounts and insured-event payments. Private annuities require contract classification; no general exemption is verified.",
      "audit": "unresolved"
    },
    "government": {
      "status": "relief",
      "note": "Statutory pension and social-insurance income are excluded under the income tax code.",
      "audit": "provisional"
    },
    "occupational": {
      "status": "mixed",
      "note": "Employment-related statutory pension exclusion may apply; private employer-funded plan outside statutory pension rules requires classification.",
      "audit": "provisional"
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
      ]
    ]
  },
  "Laos": {
    "private": {
      "status": "mixed",
      "note": "Income Tax Law 88/NA art. 34(3) exempts pensions; art. 34(13) addresses insurance compensation. Confirm that a personal annuity qualifies as a pension or exempt insurance payment rather than another taxable return.",
      "audit": "provisional"
    },
    "government": {
      "status": "relief",
      "note": "Income Tax Law 88/NA, effective 2026, art. 34(3) includes pension payments among exempt income; verify classification of separate supplements.",
      "audit": "provisional"
    },
    "occupational": {
      "status": "mixed",
      "note": "Article 34(3) exempts pension payments. Employer payments classified as pensions can qualify; other deferred remuneration can remain taxable under art. 33.",
      "audit": "provisional"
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
      "note": "Personal pension fund/insurance payments follow separate capital-income rules according to source and contributions.",
      "audit": "provisional"
    },
    "government": {
      "status": "mixed",
      "note": "Public pension generally taxed above pensioner non-taxable minimum.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "mixed",
      "note": "Employer-plan pension income taxable subject to tax-free minimum and fund-specific rules.",
      "audit": "provisional"
    },
    "sources": [
      [
        "State Revenue Service — PIT and pensioner minimum",
        "https://www.vid.gov.lv/en/personal-income-tax"
      ],
      [
        "State Revenue Service — PIT rates, pension and private funds",
        "https://www.vid.gov.lv/en/personal-income-tax-rates"
      ]
    ]
  },
  "Lebanon": {
    "private": {
      "status": "mixed",
      "note": "Private-fund retirement pensions and lifetime benefits fall within salary-tax jurisdiction; statutory exemptions must be checked.",
      "audit": "provisional"
    },
    "government": {
      "status": "mixed",
      "note": "Payments from public funds fall within the pension income provisions, subject to listed exemptions.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "mixed",
      "note": "Employment-related private-fund retirement pensions fall within salary-tax provisions if paid to residents or for Lebanese services.",
      "audit": "provisional"
    },
    "sources": [
      [
        "Income Tax Law, arts. 46–47",
        "https://www.finance.gov.lb/en-us/Taxation/LRT/Documents/%D9%82%D8%A7%D9%86%D9%88%D9%86%20%D8%B6%D8%B1%D9%8A%D8%A8%D8%A9%20%D8%A7%D9%84%D8%AF%D8%AE%D9%84.pdf#page=25"
      ],
      [
        "Finance Ministry — salary, wage and retirement-pension tax",
        "https://www.finance.gov.lb/ar-lb/Taxation/Individuals/D-S/Pages/Tax-on-DASS.aspx"
      ]
    ]
  },
  "Lithuania": {
    "private": {
      "status": "mixed",
      "note": "2026 funded pension withdrawals have payment-specific exemptions under the funded pension law; personal third-pillar conditions differ.",
      "audit": "provisional"
    },
    "government": {
      "status": "relief",
      "note": "State social-insurance and other specified statutory pensions are exempt under the PIT law.",
      "audit": "provisional"
    },
    "occupational": {
      "status": "mixed",
      "note": "Funded pension payouts depend on statutory eligibility and timing; check whether voluntary employment plan falls within exemption.",
      "audit": "provisional"
    },
    "sources": [
      [
        "VMI — 2026 funded pension payout taxation",
        "https://www.vmi.lt/evmi/web/guest/del-ismoku-pagal-pensiju-kaupimo-istatyma-apmokestinimo-nuo-2026-m"
      ],
      [
        "Law on Personal Income Tax, art. 17 (official translation; verify current amendment)",
        "https://e-seimas.lrs.lt/rs/legalact/TAD/TAIS.315889/"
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
      "note": "Ordinary pension income is generally taxable; tax credits and allowances affect net liability.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "relief",
      "note": "Domestic employer-sponsored supplementary pension benefits, including qualifying annuity or lump sum, are exempt for resident recipients.",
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
      "note": "Annuities and unapproved pensions generally taxable unless specifically exempt; approved relief is conditional.",
      "audit": "corroborated"
    },
    "government": {
      "status": "mixed",
      "note": "Sch. 6 para. 30: exempt at 55, statutory compulsory age or certified ill health; optional early retirement taxed until 55. Only highest pension exempt.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "mixed",
      "note": "HASiL approval required; same age, ill-health and multiple-pension rules. Nonqualifying payouts generally taxable.",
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
      "note": "Qualifying pension income after age 61 exempt up to 2026 combined cap; private benefits outside pension definition differ.",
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
      "note": "Private pension payments and retirement lump sums can qualify for exemptions; above applicable limits payments may be taxable.",
      "audit": "provisional"
    },
    "government": {
      "status": "mixed",
      "note": "Retirement pension exemptions depend on annual limit and eligibility; check applicable year's amounts.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "mixed",
      "note": "Employer pension lump sums qualify for limited exemption; excess may be taxable under § 10(1)(a)(ii).",
      "audit": "provisional"
    },
    "sources": [
      [
        "MRA — exempt income",
        "https://www.mra.mu/index.php/individuals/exempt-income?highlight=WyJyZXNpZGVudCJd"
      ],
      [
        "MRA — pension lump-sum ruling",
        "https://www.mra.mu/download/CompITVATRulingsreviewed010725.pdf#page=166"
      ]
    ]
  },
  "Mexico": {
    "private": {
      "status": "mixed",
      "note": "Qualified retirement account and life annuity benefits receive capped exemption; excess and standalone contracts differ.",
      "audit": "provisional"
    },
    "government": {
      "status": "mixed",
      "note": "Specified retirement pensions exempt only up to statutory ceiling under art. 93(IV)–(V).",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "mixed",
      "note": "Qualifying employer retirement benefits and pensions receive capped exemption; employment severance separate.",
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
      "note": "State social insurance pensions and statutory social assistance from state funds are exempt.",
      "audit": "provisional"
    },
    "occupational": {
      "status": "mixed",
      "note": "State social-insurance pensions are exempt under art. 20(a); under art. 68 distributions from non-state pension funds enter recipient gross income even if funded by an employer.",
      "audit": "provisional"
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
      ]
    ]
  },
  "Monaco": {
    "private": {
      "status": "exempt",
      "note": "No Monaco personal income tax for most residents; French-national exception applies.",
      "audit": "provisional"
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
      ]
    ]
  },
  "Montenegro": {
    "private": {
      "status": "mixed",
      "note": "Ordinary pensions excluded; private annuity must meet pension definition to receive exclusion.",
      "audit": "provisional"
    },
    "government": {
      "status": "mixed",
      "note": "Ordinary statutory pensions excluded, except pensions under the law governing salaries of state/public officials.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "mixed",
      "note": "Ordinary pension exclusion applies; voluntary employer products and specified public-official pensions require separate classification.",
      "audit": "provisional"
    },
    "sources": [
      [
        "Government — Personal Income Tax Act, pension exclusion",
        "https://wapi.gov.me/download/d708eddc-4101-4c20-b77a-90c176ff0a41?version=1.0#page=2"
      ]
    ]
  },
  "Morocco": {
    "private": {
      "status": "mixed",
      "note": "Retirement annuities under basic regimes qualify for exemption from 2026; supplementary/private products need classification.",
      "audit": "provisional"
    },
    "government": {
      "status": "relief",
      "note": "Basic retirement regime pensions qualify for 2026 exemption; supplementary benefits are outside the stated basic-scheme exemption.",
      "audit": "provisional"
    },
    "occupational": {
      "status": "mixed",
      "note": "Basic regime pensions exempt; supplementary occupational schemes need separate assessment.",
      "audit": "provisional"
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
      ]
    ]
  },
  "Namibia": {
    "private": {
      "status": "mixed",
      "note": "Qualifying retirement-annuity or preservation fund lump sums are exempt; periodic annuity can be taxable.",
      "audit": "provisional"
    },
    "government": {
      "status": "taxable",
      "note": "Ordinary pensions fall within income tax unless a statutory exemption applies; eligible lump sums differ.",
      "audit": "provisional"
    },
    "occupational": {
      "status": "mixed",
      "note": "Qualifying pension/provident fund retirement lump sums exempt to prescribed extent; recurring pensions are taxed.",
      "audit": "provisional"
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
      "note": "Retirement-fund payments have tax and withholding rules that depend on approved status, contributions and payment form.",
      "audit": "provisional"
    },
    "government": {
      "status": "mixed",
      "note": "Retirement payments have special computation and withholding; public pensions must be classified under the applicable exemption rules.",
      "audit": "provisional"
    },
    "occupational": {
      "status": "mixed",
      "note": "Approved retirement funds and unapproved funds have different computation and withholding rules under the Income Tax Act.",
      "audit": "provisional"
    },
    "sources": [
      [
        "Nepal Income Tax Act § 65 — retirement payments (government-hosted unofficial translation)",
        "https://giwmscdnone.gov.np/media/pdf_upload/bp1_jhzhhbf.pdf#page=62"
      ],
      [
        "Nepal Income Tax Act § 88 — withholding (government-hosted unofficial translation)",
        "https://giwmscdnone.gov.np/media/pdf_upload/bp1_jhzhhbf.pdf#page=79"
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
      "note": "Work-related pensions generally enter income tax with withholding; lump-sum/commutation rules differ.",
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
      "note": "Benefits from funds approved by competent authority or regulated by special law are exempt, Law 822 art. 19(6); unapproved annuities need review.",
      "audit": "provisional"
    },
    "government": {
      "status": "relief",
      "note": "Benefits paid by social-security regimes, including retirement pensions, are exempt under Law 822 art. 19(5).",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "relief",
      "note": "Benefits paid by non-social-security savings/pension funds approved by the competent authority or specially regulated are exempt under art. 19(6).",
      "audit": "provisional"
    },
    "sources": [
      [
        "Law No. 822 — Tax Concertation (official ministry copy)",
        "https://www.mem.gob.ni/wp-content/uploads/2023/08/Ley-No.-822.pdf#page=6"
      ],
      [
        "DGI — work-income exemptions and withholding",
        "https://www.dgi.gob.ni/FAQ/materia_imponible_y_hecho_gene.htm"
      ]
    ]
  },
  "North Macedonia": {
    "private": {
      "status": "mixed",
      "note": "Voluntary funded pension payments take account of own or previously taxed contributions.",
      "audit": "provisional"
    },
    "government": {
      "status": "taxable",
      "note": "Pension income is calculated net of contributions and personal tax exemption.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "mixed",
      "note": "Mandatory/voluntary funded pensions follow income-tax computation and contribution deductions.",
      "audit": "provisional"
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
      "note": "Occupational pension income generally taxed under pension provisions; product-specific exceptions apply.",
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
      "note": "Voluntary Pension System withdrawals and pension not from former employer have distinct tax rules and specified exemptions.",
      "audit": "provisional"
    },
    "government": {
      "status": "mixed",
      "note": "Former-employer pension is subject to special 2025 Act thresholds, including exemption for recipients over 70; confirm year.",
      "audit": "provisional"
    },
    "occupational": {
      "status": "mixed",
      "note": "Former-employer pension taxed under special schedule above threshold unless eligibility exemption applies.",
      "audit": "provisional"
    },
    "sources": [
      [
        "Finance Act 2025 — former-employer pension schedule",
        "https://download1.fbr.gov.pk/Docs/2025629106147620FInanceAct2025.pdf#page=86"
      ],
      [
        "FBR — Finance Act circular, pension taxation",
        "https://download1.fbr.gov.pk/Docs/2025841183918948CircularNo01of2025-26IncomeTax.pdf#page=3"
      ]
    ]
  },
  "Panama": {
    "private": {
      "status": "mixed",
      "note": "Personal annuities depend on Panamanian source and applicable exemptions; local gross income includes pensions.",
      "audit": "provisional"
    },
    "government": {
      "status": "mixed",
      "note": "Domestic pensions fall within gross income; statutory social-security exemptions require classification.",
      "audit": "provisional"
    },
    "occupational": {
      "status": "mixed",
      "note": "Employment-related local pensions included in gross income subject to applicable retirement exemptions.",
      "audit": "provisional"
    },
    "sources": [
      [
        "Fiscal Code art. 696 — gross income",
        "https://dgi.mef.gob.pa/INM/LDR/Ley%20N%C2%B0%2006%20de%2003%20de%20febrero%20de%202005.pdf#page=89"
      ],
      [
        "DGI — domestic employment income including pensions",
        "https://dgi.mef.gob.pa/DInforme/GD-ISR.php/DJRP-Juridica"
      ]
    ]
  },
  "Paraguay": {
    "private": {
      "status": "mixed",
      "note": "Qualifying regulated private voluntary retirement fund benefits may be exempt under Decree 3184/2019 art. 10; early withdrawal or standalone annuity can be taxable.",
      "audit": "provisional"
    },
    "government": {
      "status": "relief",
      "note": "Law 6380 art. 56(8) exempts statutory retirement pensions and noncontributory/gratuitous pensions within qualifying categories.",
      "audit": "provisional"
    },
    "occupational": {
      "status": "mixed",
      "note": "Qualifying legally regulated retirement funds may receive exemption; premature withdrawal or nonqualifying benefit is different.",
      "audit": "provisional"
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
      ]
    ]
  },
  "Peru": {
    "private": {
      "status": "mixed",
      "note": "Life annuities/pensions originating in personal employment are excluded from income tax; independent investment annuities require classification.",
      "audit": "provisional"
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
      ]
    ]
  },
  "Philippines": {
    "private": {
      "status": "mixed",
      "note": "Qualified retirement products may be exempt; standalone personal annuity outside qualified plan needs classification.",
      "audit": "provisional"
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
      ]
    ]
  },
  "Poland": {
    "private": {
      "status": "mixed",
      "note": "Qualifying IKE withdrawals are tax-free; IKZE and other products have separate tax regimes.",
      "audit": "corroborated"
    },
    "government": {
      "status": "taxable",
      "note": "Statutory pension income normally taxed; threshold and income deductions apply.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "mixed",
      "note": "Occupational pensions generally enter taxable pension income; qualifying employee capital-plan payout may have separate relief.",
      "audit": "provisional"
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
      "note": "No general personal income tax on ordinary personal pension receipts; business income rules are separate.",
      "audit": "provisional"
    },
    "government": {
      "status": "exempt",
      "note": "No general personal income tax on ordinary government pension receipts.",
      "audit": "provisional"
    },
    "occupational": {
      "status": "exempt",
      "note": "No general personal income tax on ordinary employment pension receipts.",
      "audit": "provisional"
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
      "note": "Voluntary funded pension payments fall under pension-income rules, subject to deduction of net contributions and statutory thresholds.",
      "audit": "provisional"
    },
    "government": {
      "status": "mixed",
      "note": "State and budget-funded pensions enter pension-income taxation; monthly threshold and withholding apply.",
      "audit": "provisional"
    },
    "occupational": {
      "status": "mixed",
      "note": "Mandatory and voluntary funded pensions enter pension-income regime; special computation and thresholds apply.",
      "audit": "provisional"
    },
    "sources": [
      [
        "ANAF — pension income definition",
        "https://static.anaf.ro/static/10/Brasov/Brasov/VenPensiiChirii2025.pdf#page=4"
      ],
      [
        "ANAF — pension income tax calculation",
        "https://static.anaf.ro/static/10/Brasov/Brasov/VenPensiiChirii2025.pdf#page=6"
      ]
    ]
  },
  "Russia": {
    "private": {
      "status": "mixed",
      "note": "Non-government pension fund payments can be taxable; exemptions depend on contract, contributor and payout.",
      "audit": "provisional"
    },
    "government": {
      "status": "relief",
      "note": "Statutory state/insurance pensions and associated fixed payments are excluded from individual income tax.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "mixed",
      "note": "Non-state occupational pension payments can be taxed, depending on fund/contract and contribution status.",
      "audit": "provisional"
    },
    "sources": [
      [
        "Federal Tax Service — state and insurance pension exemption",
        "https://www.nalog.gov.ru/rn38/ifns/imns38_08/events/16641319/"
      ],
      [
        "FTS — non-government pensions and tax",
        "https://www.nalog.gov.ru/rn28/news/activities_fts/16626227/"
      ]
    ]
  },
  "Saudi Arabia": {
    "private": {
      "status": "exempt",
      "note": "Ordinary pension receipts are outside the general business-income tax scope; business activities are separate.",
      "audit": "provisional"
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
      "status": "mixed",
      "note": "Annuities fall within pension/annuity income-tax provisions; source and deduction rules determine liability.",
      "audit": "provisional"
    },
    "government": {
      "status": "taxable",
      "note": "Pension income is in the personal income-tax regime; statutory relief and pension exclusions must be checked.",
      "audit": "provisional"
    },
    "occupational": {
      "status": "taxable",
      "note": "Pensions and life annuities are within income-tax provisions; special exemptions may apply to particular plans.",
      "audit": "provisional"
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
      ]
    ]
  },
  "Serbia": {
    "private": {
      "status": "mixed",
      "note": "Voluntary pension funds have contribution relief; payout must qualify under the pension exemption rather than assuming all annuities exempt.",
      "audit": "provisional"
    },
    "government": {
      "status": "relief",
      "note": "Statutory old-age pensions are exempt under Personal Income Tax Law art. 9.",
      "audit": "provisional"
    },
    "occupational": {
      "status": "mixed",
      "note": "Mandatory statutory pensions exempt; voluntary pension fund and employer-paid benefits must be separately classified.",
      "audit": "provisional"
    },
    "sources": [
      [
        "Serbian Ministry of Finance — Personal Income Tax Law (unofficial consolidation)",
        "https://mfin.gov.rs/sr/propisi-1/zakon-o-porezu-na-dohodak-gradjana-1"
      ],
      [
        "Serbian Tax Administration — consolidated Personal Income Tax Law",
        "https://www.purs.gov.rs/upload/media/2025/11/24/760462/Law_on_personal_income_tax.pdf#page=1"
      ]
    ]
  },
  "Seychelles": {
    "private": {
      "status": "relief",
      "note": "Private pension benefits are exempt under the income tax change announced by government in 2021; qualify as pension benefits.",
      "audit": "provisional"
    },
    "government": {
      "status": "relief",
      "note": "State and Seychelles Pension Fund retirement pension receive exemption.",
      "audit": "provisional"
    },
    "occupational": {
      "status": "relief",
      "note": "Qualifying private pension payments are exempt; distinguish employment gratuity rules.",
      "audit": "provisional"
    },
    "sources": [
      [
        "Ministry of Finance — removal of tax on private pensions",
        "https://www.finance.gov.sc/blog/2021/07/29/government-removes-tax-on-private-pension/"
      ],
      [
        "Seychelles Revenue Commission — income tax and retirement pension",
        "https://src.gov.sc/income-and-non-monetary-benefits-tax/"
      ]
    ]
  },
  "Singapore": {
    "private": {
      "status": "mixed",
      "note": "IRAS generally excludes ordinary personal annuities including CPF LIFE payouts from income tax. Business/partnership annuities and Supplementary Retirement Scheme (SRS) withdrawals have separate rules; 50% or 100% of SRS withdrawals can be taxable.",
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
      "note": "Voluntary supplementary pension or life-insurance annuities have separate tax rules; statutory social insurance exemption does not settle them.",
      "audit": "provisional"
    },
    "government": {
      "status": "relief",
      "note": "Statutory old-age/social insurance pensions are exempt under Income Tax Act § 9(2)(a).",
      "audit": "provisional"
    },
    "occupational": {
      "status": "mixed",
      "note": "Mandatory equivalent social insurance exempt; supplementary voluntary funded pension requires separate tax computation.",
      "audit": "provisional"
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
      ]
    ]
  },
  "Slovenia": {
    "private": {
      "status": "mixed",
      "note": "Pension annuities from supplementary insurance are reportable; special taxable portion/relief requires classification.",
      "audit": "provisional"
    },
    "government": {
      "status": "taxable",
      "note": "Ordinary mandatory pension income is reportable, with pension-related relief and allowances.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "mixed",
      "note": "Mandatory pensions enter taxable income; supplementary pension annuity rules and reductions differ.",
      "audit": "provisional"
    },
    "sources": [
      [
        "Financial Administration — employment and pension income",
        "https://www.fu.gov.si/davki_in_druge_dajatve/podrocja/dohodnina/dohodnina_dohodek_iz_zaposlitve"
      ],
      [
        "FURS — pension and supplemental annuity reporting",
        "https://www.fu.gov.si/zivljenjski_dogodki_prebivalci/prebivam_v_sloveniji_in_prejemam_pokojnino_iz_tujine"
      ]
    ]
  },
  "South Africa": {
    "private": {
      "status": "taxable",
      "note": "Retirement annuity and ordinary annuity income generally taxable; qualifying lump sums use special cumulative tables.",
      "audit": "corroborated"
    },
    "government": {
      "status": "taxable",
      "note": "Government retirement pensions/annuities generally taxed with PAYE; specified social grants differ.",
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
      "note": "Private pension income can be taxed separately or under comprehensive income based on threshold and contribution basis.",
      "audit": "provisional"
    },
    "government": {
      "status": "mixed",
      "note": "Public pension income attributable to post-2001 contributions generally taxable; specified benefits exempt.",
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
      "note": "Public retirement pensions generally employment income, with specified disability exemptions.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "taxable",
      "note": "Domestic and qualifying EU occupational pension plan benefits generally employment income; individual exclusions and lump-sum rules apply.",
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
      "note": "Retirement fund payments representing qualifying investment income and certain approved benefits are exempt; other private annuities need classification.",
      "audit": "provisional"
    },
    "government": {
      "status": "relief",
      "note": "Government or departmental pension is exempt under the Inland Revenue Act schedule.",
      "audit": "provisional"
    },
    "occupational": {
      "status": "mixed",
      "note": "Qualifying pension fund or Employees Trust Fund retirement amounts exempt to specified extent; other retirement payments can be taxable.",
      "audit": "provisional"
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
      "note": "Private pension insurance and pension account payout generally treated as pension income.",
      "audit": "provisional"
    },
    "government": {
      "status": "taxable",
      "note": "State pension generally taxed as income with age-dependent basic deductions.",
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
      ]
    ]
  },
  "Switzerland": {
    "private": {
      "status": "mixed",
      "note": "Third-pillar annuity income taxable; qualifying retirement capital withdrawals use separate tax.",
      "audit": "provisional"
    },
    "government": {
      "status": "taxable",
      "note": "First-pillar OASI pension generally taxed as income; supplementary welfare benefits need separate review.",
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
      ]
    ]
  },
  "Taiwan": {
    "private": {
      "status": "mixed",
      "note": "Personal retirement income can fall under separation-income rules, subject to payment form, contribution basis and deductible amounts.",
      "audit": "provisional"
    },
    "government": {
      "status": "mixed",
      "note": "Retirement pay and lifetime pension fall within separation-income category; statutory exemptions must be checked.",
      "audit": "provisional"
    },
    "occupational": {
      "status": "mixed",
      "note": "Former-employer pension is separation income under Income Tax Act art. 14, category 9; thresholds and payment type matter.",
      "audit": "provisional"
    },
    "sources": [
      [
        "National Taxation Bureau — pension taxable-income computation",
        "https://www.ntbt.gov.tw/english/singlehtml/745d73afa03148fea8b721bb9403238e?cntId=73357444819d477ca7ccf0c303c82fa9"
      ],
      [
        "Tax Bureau — withholding on retirement pay",
        "https://www.ntbt.gov.tw/english/multiplehtml/5c31910bdf4448b8a5193457d84e2cb3"
      ]
    ]
  },
  "Tajikistan": {
    "private": {
      "status": "mixed",
      "note": "State and insurance pensions are exempt; other non-state pension payments fall under withholding rules. Verify pension classification.",
      "audit": "provisional"
    },
    "government": {
      "status": "relief",
      "note": "The 2025 Tax Code exempts state and insurance pensions; confirm classification of separate public-service supplements.",
      "audit": "provisional"
    },
    "occupational": {
      "status": "mixed",
      "note": "Pensions from prior employment generally fall within employment income; the statutory exemption for state or insurance pensions can reverse that result.",
      "audit": "provisional"
    },
    "sources": [
      [
        "Tax Committee — 2025 Tax Code, pension withholding agents",
        "https://andoz.tj/docs/kodex/Kodex_14_05_2025_Nav_ENG_en.pdf#page=146"
      ],
      [
        "Tax Code — personal income provisions",
        "https://andoz.tj/docs/kodex/Kodex_14_05_2025_Nav_ENG_en.pdf#page=115"
      ]
    ]
  },
  "Tanzania": {
    "private": {
      "status": "mixed",
      "note": "Retirement payments from a resident approved retirement fund are exempt under the specified statutory rule; other private products require classification.",
      "audit": "provisional"
    },
    "government": {
      "status": "mixed",
      "note": "Approved resident retirement fund payments are exempt; public benefit classification and plan approval must be established.",
      "audit": "provisional"
    },
    "occupational": {
      "status": "mixed",
      "note": "Approved resident retirement fund distributions are exempt; employer retirement payments outside such a fund enter employment income unless otherwise excluded.",
      "audit": "provisional"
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
      "note": "Private annuity or insurance payment depends on product/exemption; personal premium deductions do not establish pension payout exemption.",
      "audit": "provisional"
    },
    "government": {
      "status": "taxable",
      "note": "Ordinary employment pensions are assessable under § 40(1); statutory or specific provident-fund exemptions may apply.",
      "audit": "provisional"
    },
    "occupational": {
      "status": "mixed",
      "note": "Employer pension generally assessable; qualifying provident-fund retirement installments/benefits can be exempt under specific age/service rules.",
      "audit": "corroborated"
    },
    "sources": [
      [
        "Revenue Department — P.N.D.90 pension income",
        "https://www.rd.go.th/fileadmin/download/english_form/2025/PIT90_2568_eng_310368_02.pdf"
      ],
      [
        "Revenue Department — qualifying provident fund retirement payments",
        "https://www.rd.go.th/65497.html"
      ]
    ]
  },
  "Trinidad and Tobago": {
    "private": {
      "status": "mixed",
      "note": "Private pension/annuity payments may be taxable with applicable allowances and deductions; exempt payments depend on plan.",
      "audit": "provisional"
    },
    "government": {
      "status": "taxable",
      "note": "Ordinary pension payments subject to income-tax withholding, with applicable personal allowances.",
      "audit": "provisional"
    },
    "occupational": {
      "status": "taxable",
      "note": "Employer pensions generally subject to tax withholding; multiple payers must coordinate tax declarations.",
      "audit": "provisional"
    },
    "sources": [
      [
        "IRD — pensioner income tax and withholding",
        "https://www.ird.gov.tt/pensioner"
      ],
      [
        "Inland Revenue Division — Income Tax Act, ch. 75:01",
        "https://www.ird.gov.tt/Media/Default/IRDLegislation/Ch2024_75.01-Income-Tax-Act--2024.pdf#page=25"
      ]
    ]
  },
  "Tunisia": {
    "private": {
      "status": "mixed",
      "note": "Lifetime annuities and pensions enter the income-tax category with the statutory deduction; qualifying exemptions can differ.",
      "audit": "provisional"
    },
    "government": {
      "status": "taxable",
      "note": "Public retirement pensions enter IRPP with the pension deduction, currently described as 25% for domestic pensions.",
      "audit": "provisional"
    },
    "occupational": {
      "status": "taxable",
      "note": "Occupational pensions and annuities enter IRPP subject to pension deduction and special exemptions.",
      "audit": "provisional"
    },
    "sources": [
      [
        "Finance Ministry — pension income deduction and tax rules",
        "https://www.finances.gov.tn/fr/apercu-general-sur-la-fiscalite"
      ]
    ]
  },
  "Türkiye": {
    "private": {
      "status": "mixed",
      "note": "Individual retirement products and payments from foundations follow separate income or withholding rules; exemption limits vary.",
      "audit": "provisional"
    },
    "government": {
      "status": "relief",
      "note": "Pensions paid by statutory retirement funds are exempt subject to statutory conditions.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "mixed",
      "note": "Statutory social-security and qualifying fund pensions receive exemptions; taxable excess from certain supplementary schemes can remain.",
      "audit": "provisional"
    },
    "sources": [
      [
        "Revenue Administration — pension exemption FAQ",
        "https://intvrg.gib.gov.tr/hazirbeyan/faqDiger.html"
      ],
      [
        "Revenue Administration — foundation pension exemption ruling",
        "https://gib.gov.tr/mevzuat/kanun/433/ozelge/21383"
      ]
    ]
  },
  "Turkmenistan": {
    "private": {
      "status": "relief",
      "note": "Pension payments under non-state pension insurance are excluded from the tax base by Tax Code art. 187(1)(b).",
      "audit": "provisional"
    },
    "government": {
      "status": "relief",
      "note": "Statutory pensions under Turkmen and other states' pension laws are excluded.",
      "audit": "provisional"
    },
    "occupational": {
      "status": "relief",
      "note": "Qualifying non-state pension-insurance payments are excluded; employer benefits outside pension insurance require classification.",
      "audit": "provisional"
    },
    "sources": [
      [
        "Mejlis — Tax Code, official consolidated text, art. 187",
        "https://www.mejlis.gov.tm/single-code/10?lang=ru"
      ]
    ]
  },
  "Ukraine": {
    "private": {
      "status": "mixed",
      "note": "Private pension contributions and payments have special income-tax provisions; distinguish funded or insurance products from state pensions.",
      "audit": "provisional"
    },
    "government": {
      "status": "relief",
      "note": "Statutory pension payments are excluded as provided in Tax Code art. 165; exact category determines exemption.",
      "audit": "provisional"
    },
    "occupational": {
      "status": "mixed",
      "note": "Employer contributions and non-state pension insurance payments follow separate provisions; qualifying statutory benefits excluded.",
      "audit": "provisional"
    },
    "sources": [
      [
        "State Tax Service — Tax Code, Chapter IV",
        "https://tax.gov.ua/nk/rozdil-iv--podatok-na-dohodi-fizichnih-o/"
      ],
      [
        "STS — reporting of pension payment",
        "https://km.tax.gov.ua/media-ark/news-ark/996158.html"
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
      "note": "Personal pension and pension-annuity income is generally taxable above applicable allowances; qualifying pension lump sums can be partly tax-free. Qualifying purchased life annuities have a separate calculated capital-element exemption.",
      "audit": "corroborated"
    },
    "government": {
      "status": "taxable",
      "note": "State pension and public-service pension income ordinarily taxable subject to personal allowance.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "mixed",
      "note": "Workplace pension regular payments taxable; qualifying lump-sum portion can be tax-free.",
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
      "note": "Domestic private retirement benefits of a similar nature are within IASS; ordinary non-pension investment annuities need classification.",
      "audit": "provisional"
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
      ]
    ]
  },
  "Uzbekistan": {
    "private": {
      "status": "mixed",
      "note": "Statutory accumulated retirement pension payments and earnings are exempt under Law 702-II; standalone annuities require separate classification.",
      "audit": "provisional"
    },
    "government": {
      "status": "relief",
      "note": "State pension payments under State Pension Law art. 67 are exempt from tax.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "mixed",
      "note": "Statutory accumulated retirement pension payments are exempt; independent employer plans are not automatically within that exemption.",
      "audit": "provisional"
    },
    "sources": [
      [
        "State Pension Law, art. 67 — official legislation database",
        "https://lex.uz/ru/acts/112312?ONDATE=19.03.2024+00"
      ],
      [
        "Law 702-II on accumulated retirement pension provision — official legislation database",
        "https://www.lex.uz/docs/391377"
      ]
    ]
  },
  "Venezuela": {
    "private": {
      "status": "mixed",
      "note": "Income Tax Law art. 14(4), (6) excludes qualifying retirement fund products and retirement pensions; current official consolidation not retrieved.",
      "audit": "provisional"
    },
    "government": {
      "status": "mixed",
      "note": "Article 14(6) exempts retirement, old-age and disability pensions under applicable legislation; current official consolidation not retrieved.",
      "audit": "provisional"
    },
    "occupational": {
      "status": "mixed",
      "note": "Article 14(4), (6) provides exemption for qualifying pension fund products and retirement pensions; check current version and plan qualification.",
      "audit": "provisional"
    },
    "sources": [
      [
        "Income Tax Law art. 14(4), (6) — legislative text reproduction (official current copy not retrieved)",
        "https://docs.venezuela.justia.com/federales/leyes/ley-de-impuesto-sobre-la-renta.pdf#page=9"
      ],
      [
        "2015 Income Tax Law — legislative reproduction",
        "https://tugacetaoficial.com/leyes/ley-de-impuesto-sobre-la-renta-diciembre-2015/"
      ]
    ]
  },
  "Vietnam": {
    "private": {
      "status": "relief",
      "note": "Benefits paid by qualifying supplementary and voluntary pension funds are exempt under the 2026 consolidated PIT law.",
      "audit": "provisional"
    },
    "government": {
      "status": "relief",
      "note": "Social Insurance Fund pension payments exempt under the 2026 consolidated PIT law.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "relief",
      "note": "Qualifying supplementary pension-fund payments exempt; nonqualified employer distributions require classification.",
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
      ]
    ]
  },
  "Zambia": {
    "private": {
      "status": "relief",
      "note": "Qualifying pension benefits are exempt; determine whether individual pension payment meets constitutional definition.",
      "audit": "provisional"
    },
    "government": {
      "status": "relief",
      "note": "Pension benefits in respect of service are exempt under the constitutional amendment and ZRA guidance.",
      "audit": "provisional"
    },
    "occupational": {
      "status": "relief",
      "note": "Qualifying pension withdrawals, advances and lump sums are exempt; distinguish non-pension allowances.",
      "audit": "provisional"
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
      ]
    ]
  },
  "Zimbabwe": {
    "private": {
      "status": "mixed",
      "note": "A qualifying pension fund pension is exempt if the recipient attained age 55 before the assessment year began. Personal annuities outside qualifying funds require separate treatment.",
      "audit": "corroborated"
    },
    "government": {
      "status": "mixed",
      "note": "ZIMRA grants the Consolidated Revenue Fund pension exemption only if the recipient attained age 55 before the assessment year began.",
      "audit": "corroborated"
    },
    "occupational": {
      "status": "mixed",
      "note": "A pension fund payout qualifies for the age-based pension exemption if the recipient attained age 55 before the assessment year began; earlier payments and nonqualifying plans differ.",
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
