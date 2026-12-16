/* Данные сайта: фотографии берутся с хостинга портфолио Ивана (i.wfolio.ru) */
const W = 'https://i.wfolio.ru/x/';
const GL = W + 'zfNWg0RActCaYvCdP8NS6h3QcKqIOO7I/oVCmpsR2A0_zCBuWQbm7dJYwNQ6ysoqE/';
const GS = W + 'cXPZPmu9lCw5tkRNat7JtyHjrPiZiclN/VJgIrluFLtZWGwzaT5FJ07DuSK__bTQA/';
const ML = W + 'uZ-vrbqj2EegGiEP2PkuXpLMz0pLkiV4/5a_lWnU8cg1dKaTYw03P6QBmYGd6Esmb/VmZPdAZBpoFKJJAOfuMho';
const pair = a => a.map(([l, s]) => ({ L: GL + l, S: GS + s }));

const SITE = {
  phone: '8 901 511 82 16',
  tel: 'tel:+79015118216',
  mail: 'majorsivan21@yandex.ru',
  vk: 'https://vk.com/majors_ivan',
  vkName: 'majors_ivan',
  oldSite: 'https://majorsivan.ru/'
};

const HERO = [
  W + 'zfNWg0RActCaYvCdP8NS6h3QcKqIOO7I/oVCmpsR2A0_zCBuWQbm7dJYwNQ6ysoqE/b_W72lpoaVdgEX9a9phQzlIAl8ID_2PX/5NU_RpowtRQTgi9CBQbM2Ekv7q61vkB7/vIt1j7IKYWpVBRbD25WRVA.jpg'
];
const COVERS = {
  portrait: W + 'D9FwV61StEWnhy9Ae-2uUcgq1gLpgypd/Q2GDvSSoyP361FfumWk0G0uzvZQ6qMSQ/jekK_Xid9Q4lKk7kM5dgXa621XZvYs84/bJIsLLO8_fPk4qfIGtvrh1kdeMj-Dkay/miAfjbWw74Fz1uXebnzH-hAB5_hsC5MA/45WFRECgLNYP6fFRIobF2ty-eLhsQjCX.jpg',
  report: W + '0qXeCBqTFjP2Bz_7uD9giFhB5NJnD1c7/TrvyRW_9c8NCJ3_FK1CmyPCQ4la6Zj2r/EDIiMY11-1W8spVBfdMMFLWgKF2qs-vq/R3KCX5R8uM4F1I-2gOI7ODRHZ0HGh6JM/F20EAiYXnSHdH6FW1O8QcOPGtkXlImmM/7Wz1djmiSn5cbpJHukVrWcTMNxwzbZ9X.jpg',
  media: W + 'MlmeFTnqhAtDRfRnKvG7GNNu4DBvTVvV/pL15GZTvcdlgPIlsueY0bBJScFQSLUF0/m82j_2Uwj1tieG-dXGLTcOAlf6CUOSiN/fi8XywQ2V_rxupNEPfchM8ucdn112goe/hNt_t68QmrhBTEcdLFFX7rFYEdv11rHH/49x2UmyTCkK20cujAs4jA7lSn68x1JJ0.jpg',
  about: W + 'VAlQBN5UbipO8pIbqUYkHdjUgEZPOcTC/N7---dpUvzQKxRdV50l-e_llGEADOCpl/ZHv3CE6xfpbijUeLg4BESRXAceDgKsky/loHdcyF-VKrQpiyk5zBvwhSR4MdhjYG9/vtn-Em5DBchq2Mwj4OUgeLyUatT5Ib4I/7wKMCVzVEVhmua0_26Wu3m9HTm8RUGoo.jpg'
};

const GALLERY = {
  portrait: pair([
    ['5RGplySA3kZ69cxLk_5dBLWrfkzpvLyZ/s-ICjMJox4dAq61UQ5gMwCTa6PECHskG/zsZgG0CzcK_lMV9w1e5IkA.jpg', 'aXCXdQTeBCBZJzI6WqbUWoCW5JKM1t1y/Ka6uAZQtEKk2CvIJgz-2300s-raWAChA/cBeZH5KUN29BGr6-YbHuZA.jpg'],
    ['AYBBCHYN0_FaZbsEesbfOpLs_Cq3TtIW/rXBDBlLQar6Va0fTxiiZdAfDLtxudWN6/v4tn-C8RQ4AtRn9ohiJVqw.jpg', 'x849TYjOWPiON7X0zjVCgImCheQ2EbJe/22iOcsAa3Aitcik3QRK6QphXvESlqWpI/iIUUXfhFMEBcPSJbxKFu3g.jpg'],
    ['Xzyq5HAFHK_fXTRR7xGjhP2Lw5J4pfGb/3WBQfXpPGHqFkCvsh7gDzIf-kkEKWn3P/0mM_bt1H5KrCE65Dw8B6rA.jpg', '4q0GSJMwp7yXDIY5IFaLJ7eltV8x1tJ-/f68IMW6PcnS6ZE7GUJ6YPv4ctKU197sx/WA4t28X-vtx6MUuYXsZcsw.jpg'],
    ['oOHO_x63zAs7VhHvuEZFnX7J0TCr_wTt/IZUzvJ-S5vVE47we7Tt6K902Ez59DZQ5/VaOH1J7CI7LkRwsu1ArBsA.jpg', 'grUZLYpr1FJEFg_OezOF61G4KhYUQHwV/q-VQ3pPicFpSpJC2LYxs22h-7G0Re18o/8wKGFnetcVeVrAZPipJzCg.jpg'],
    ['MEQHsUN6BClsqEy4ye5q3zcRQ3LtIm6S/0BlXYI9mJ5zqwn3oI9XrBAtcywiFSnk6/FbpdJyb6vCHKJHzgliD65Q.jpg', 'ILS0lvCDTvbTa8KRWzKvTHc-A1LVFBiq/ZisB1ig7WWHOIdSFDQ88_KEIFbEUnVoM/WOAbTGZsHjPLu3AtjnZJcg.jpg'],
    ['GebP-FIfM4J7JdksdIDj94evG3ILhGtC/2gPhL_3Oo-R8hER1Im0AatXXXc4KMH51/7Uc730EswuFliI3_0-ma_Q.jpg', 'W9tBIo1oJp9aM9EgyKR5FRodEpQk54yW/ALFwPiY4wbEM0uvgiSHjIqTEL7G22YYz/UijGdygZHdYFzheSK53VOQ.jpg'],
    ['rfUlZycVDVW29fFgM8CABgfgrLPUtRp7/GGYDCDOsp_T2OeeuM7B011bW3DHg8vea/Ka24mhZQRV86bLfpTdSmrA.jpg', 'CwiYB9NFCgyBh8aUqNVdWoNF_SsSHEDB/2LsEjgggadDCndp8iDcP4xzaK1gIdph5/VFdxkknJgFKw2dFtgCeG3Q.jpg'],
    ['RP0a3Ky4SBpS2c34TOcgW8W61CXSNfyA/3QeGvSEguMFctODKX-JcGZzz5a5yZRAU/f9YF_KPL1f0mtou85N6F3w.jpg', 'fpbEs_MmDTQoMNgUvZ2JYt0aflm2l6Ex/1CqmJTyHCjUkI6t9Hn1ySlhSBNyQuh36/m2wuzZN8SYzqVdRxDGIfuQ.jpg'],
    ['RP0a3Ky4SBpS2c34TOcgW2EiQGCLtcuh/fwlNCPiW0VRFgFwtTRsx5CK-BMTZG_zy/bXmXFqsB649b1LN4un1tCw.jpg', 'fpbEs_MmDTQoMNgUvZ2JYite8oo1ep-N/mMpF_3viQADVrNiMntbMkpyMW5wUH35m/4vO-pKtvvvL523gwUEd1tQ.jpg'],
    ['nJpPOfYrhW92L70roXAMsSA1Dl3B2Vk8/jAtWEUj2kcF2G3eD27tdDnjiHfwrSlum/rEXr2kAN2slDE_UsQbWDjA.jpg', 'XpOO4vk_j23jyME1QASN71dfdm0y9u1H/hmZM8a6v29L_Y4vdvWAi6Z5cZ4ZtNv8A/lhCsIRSJfyi3lpj7QmhKog.jpg'],
    ['UAVkpkl2WxbObmScGN316rMMh1Otd55Q/FB0V6SaPiROEQ0-7nJcu-_URc6GTw6m-/fOUDyJDZMWwe3bM4Jd-vpg.jpg', '1C88XwABIzUrztbHiYlF41Fvcd2AmM_w/HgpzbqiaaPpZ4-1R3_OebzPLtiFkjgW1/BEt2j-kH1PkjkrQmnWCuyw.jpg'],
    ['MIG061h7LDTL2V8tPhYCHM3wYJnaT5s7/is0kHPa2QX3oXIfvE9U0jb8lk5EQeaC9/ybMSnp5MtHKF5kFA-Dl0Ug.jpg', 'FxAeaYU7Srk3SmR8pMRAgVvtmaZPLapz/9sqv0nYLCLcpHFKvXlkkr985CbL0_fy0/E3mWgnYOp569HZhKsYQcmw.jpg'],
    ['57tu-9fbKOZ-sVqggkvbIj-QTmRNuAUD/vtSNIgcYnsnmiUolp4s-oMURKvm601Ef/gtekDLfu_Pqpzt6zBzGF4A.jpg', 'tUFkJSwjzs_Irp_53B_Z0MiGNtlRcsz_/xJIHyHnGKJ3-t228vLK7V06Ge9nuIpsU/2okajML1CncZk0G2eeBbbg.jpg'],
    ['y7BaTLp9JikgGI6PuouisgV9OpAo-Jut/hFmEZJJVcQb337iPFTezLO1UXGNZmNBk/65B_zWeILJnDKB2F-z-0Bg.jpg', 'Bs2wXnU3aPFZ-Jm573739DjGTnlBBFhe/3SCxA-Fn9QxahyRLvhWNKr1bkVFsnQGm/bG8AeYLOwQPLsKYLfEHE3w.jpg'],
    ['eyaG87ICStVSS38jbIjQvDzO5McMJ6Ii/ZFki0jOpLQbGnRa0ZOQH8ctP-iU2wCPB/khmoju6nrx1EiFCUvWdfLA.jpg', 'Sd9HsNs-ft28nYwY9_Kaqu6252em-kCP/EEhnCaLfyIsEohKF9VSTXO5HLG35CoKZ/BW5odFeb5VOlA8lwmq1XfA.jpg'],
    ['Z5do55gMtlQi5HlWCvJDWfDmYMrJRFvp/FYPa0sIp8RxTjSrfKx1Iv3cYhcZi-sGQ/u2xMSF7joRWPPjIoWIfLQw.jpg', 'JTObGYMJ3LGNqmNaHhcUQ7d7oQlyLtGM/p-PW46p-764lfBkJ3GK9p7ti0gC8rhMi/NHsAIBlwkKfnnLE3JnjaEg.jpg'],
    ['ZFq4xtZsKwDI6AEZxGYRmp-3fbxoDFA-/re8H_5QHSsoCJfdwOM0Njj508Vxkk5fF/FSvcq_xIrXNeUxyuysuq7Q.jpg', 'jqpIAJ5awjOdDV98l7oEzhD5Yo0FfdRV/BXGTP8Fxba0dx4AsPEneIhknLs2usi_z/iDPdhhGIvq_wDhz3lBQBPg.jpg'],
    ['ysQUfUgTi1Yw983PuKwKTKvAehJpDb8-/h3ez_n9wNywynHiH5Juu8F-W0naMEvOw/zOPJ9d17_T-XUHAFOgWb-A.jpg', 'Hzk4tLyfJ_y3NN8yjfFN9yiX5MWWFx6T/ynzoCYsyOQHrWTDvicNni-YpmQY807XP/AkeGlDDLgs_UeQgE7JGolw.jpg'],
    ['x1nnAh2vgt9cUbnmrNx-DAf0gk016zw7/abRa_I_TRbQkKu3ur9o68CGQy8tqkKJ1/LpUqkwN90incm7SZv_CErg.jpg', 'mJLnZY70vaGZkCT0UN83riQ6T6becaIU/6ClssXECWkUU4e2pa7xKUmpHksAW28r4/c-_CTv0bzvW2afLMWGNdMA.jpg'],
    ['uwb9mO6pFkitfM6wEBq8QMxn7nqNA2q8/KrbgK7IZXQKE1UikrGPvttuftkwWLMXC/HPaq1SNSBLFw651GRxnlxA.jpg', 'ZMFCW6MJEgSxTkYMGbJNpCyb1WhrgbbC/b-ZWaJnmHESHe_-YSZkMXKu0Q1_JGYq7/NF6HtfhH2OZGhDQbYa4Z2Q.jpg'],
    ['AHqqmKWI2eajJ6WInuzRKtsmlZlmBVsR/pk23JMirntO7-zLdSPuXVDGKiA8y8_vs/UzyPS1QAXBrRWbi9lLphlg.jpg', '6wHfHXcUlj0ZtNbH0braSRfKCKDE6E5n/HBssT1N2iwD5JdhOHH-3kXxJrAH1MUnj/vogJvV0U-rUC5DK6kixkSQ.jpg'],
    ['YNmkclXqYzd_aHDl47vyY4488c-cV41v/Ec7JcBA243eCmkV3sz7E6W3pKb2_9_SS/n068DpVLREfToZ1HLIv_8g.jpg', 'mkgPpVFUvtqiJW-XWph4gnjxp4Rny6od/mU7lRvIDk9d4ZX2-sWwNnBAuMI6RtFm0/-1Wy82azLJvkbtWYp14aeQ.jpg'],
    ['CIOINEXf57-JV0w-UnrVhIKQsPDYNcF5/uQqivsW8y1sTtIbdbT9ZFFnHJSg6rl4p/QJBBLjpXsz9txEpaRRu1fQ.jpg', 'WHi_5gVoUMoXm8mRhKE3zU1GyM8QDVST/FyWZD-Co3XXLZoKquERffa_D3Pyhi06v/xRdT8CpdhMBjfm9SNS4F-g.jpg'],
    ['vE9nKtln4_JAM3j1pvBKDVU3fCc0Nm2z/WQY-hwiaG91q8g1HLMH0w1d4NL5gTyOq/XyzdxCteiMoYJLY07fL7pQ.jpg', '-FJukPl5dNDMnGKQH7vUa7NEVzixAl1n/7J1m_SJvxGuOOltbpAuzwH0qmQ9QG6D0/arK99CPOzk-QmMvWXxHXDA.jpg'],
    ['qy_UjsSgR3Vbc63XPdsTORVv0sdax8c2/YMp3w0XD6qD3pbmnhwNyBajDEi89MLsE/0aEdOSWKfYLE6XRSFo5JRw.jpg', 'RtU3z3XXJPrkYhTQxPffJsgT6n9UeEFw/llHRKXruNh5azNAYww5GWwHqF2SGunnZ/nSz_2w7JAnvmmvpO3bfUDA.jpg']
  ]),
  report: pair([
    ['-f-NHPuj5pZ22La4XCiCjk9eJsggwrvC/dCqygOEq3pZIX7B6BPX8KIJ-UyOvgEf8/ybTIh4vewcO0_5ODdGhLUA.jpg', 'uT-WVhY57LEgej_ObDd_47S8XqyXF01Q/dEmaPLG9RXWcHYnlHH23OzaV3ebiw69e/eHfVbgow26BFm_Q7cr5Tng.jpg'],
    ['sdGVJBUfayvQA0lpluA5pE8Wtg3AwFTl/phHTULIWbk_tl2pVRvJLldViD5eSgyC5/fTUlix_sDgHG8Rr7ieeC7A.jpg', '_7nJ52aZ8UlxbKz6xnxR9GPEwg-gifRh/iAW_NIS-ymk66DHWSrWBFe2i4yhGGNqW/NvsNXwTGFfAXxZVNJ3hsHQ.jpg'],
    ['xmHwGlsSrq3Wp6d01oWFyW-VFVBTDqHd/nOQ-QqfNcwl86XlKMDztAQcHk0Q4y2DC/KQXzRr2iY7c5VFpeU4m1og.jpg', 'jKN-MbEhvWpPbRQCRILQmRwihwFJSFpr/6i2-p1wt586vK866qR1B-7XXm5u0yqkV/iTEAz3iQ-fq6IuEq4ib9bg.jpg'],
    ['LPIUwT-uo8HduA5x32fqze8VR5DByAOc/0VPlbyRVTc8W2eZGQ0X8pxWJOD2dj-cH/xTX_WYiXKbgd8FiHW9Btew.jpg', 'JEm0dX-hY4JjVIV3WuNE_-CVidjpoe3z/fCC4KtuN2-WYT9ZiOSTGd-aYM2qU0B79/WLZzWiwHgfDxXsY2VX2Mbg.jpg'],
    ['eyaG87ICStVSS38jbIjQvFLM4XH2W05B/E_8sAtWkAryasux4Ck0Kyg-Qd_dci4mI/lfbvVsebamHGxgE7Ax1eXA.jpg', 'Sd9HsNs-ft28nYwY9_KaqgGlvy5ZUuuT/U2GaBTEheo83RgvZdePQv1O8AmMgBQf_/AH_0jhSRbjSYEGWHqrTiXQ.jpg'],
    ['AbRHskOnNt36W3Atf6-kYTJPfVZFQQSy/bZhIItX6Gv1B3nEv66ZDJu2nyLOUveLX/qHHx8IfyeFKTcA_UnEsOFQ.jpg', '9RzddJI0ZGbq8bt3yOE_m5ppmpz-aPHD/LSLdkx8vCfDwiYWyWbYe4cw3jk7prKCs/rMxnVGu5vqEl-_wO04DByQ.jpg'],
    ['Zalp1Lx0ElrN1cdYL8-dto7LoI7jA58L/ppM8xREB2gzv-065-7lI4l-CcRNQkoKu/t20Z8IV02gQN2Q8ptoJfOQ.jpg', 'RrlBzd6FUeOFY3DpFfLnEf4n9AMrQOvT/mm1qnkDRQSv66tsrQ0gA5WZutfhlusxw/LQt0tX-4AsWmiI03x3IqhQ.jpg'],
    ['22U4CyFgqgYiBrgcLtCTXlrzMpaACW-b/naGWTidEezxQPBRGksmfw5k3pu6UcWrF/ltL7UomV0OaMk_wtc6u3sw.jpg', 'dcWGRArP-EpieD4bDyzfp9awZxyGMbKM/RzwYFO4IjlESfDZh4WuDp9Jnxt1jXyFM/OKkXOaDOgAg9jgqA7nKh7w.jpg'],
    ['rH4qWIAFwnU9m7Mc66Hlq5yexQWnvjU6/p2AUlZj63_IClQyUen_ouiJDMq74mmMF/41ZjQLdWUTbxLAopHHczfw.jpg', 'nBE829bgwJCK0iWNXdka4xdefTqWa8bz/VFJGADduYR2cevKW17SSpTCgWaB47c_c/vIlBY2mFlbgoI4oYvNKCQA.jpg'],
    ['kS3PnsqRn0GNBakFTmwdi_V77ldLexKM/qi_RT3g0ytBFjhsHiUh-870BcQ3k2-U9/YmRfW_iTd6PBDGW5SHUWpw.jpg', 'uqBnwok-316CxDjv85zerCUKUb_ge7PV/5X2AIeH_hD4pldBKKptvLSwJXS3r6Ppe/v_2XC9Yp7XEUSxHGhoZZUQ.jpg'],
    ['mVLdKJ3S8XM1xEIzjlF07c1r4zYEOZdQ/eGP0Y9DX3TVRaNUSvlfBAbhVL2LPSBOB/91sJYEXTRqz_jlu3EV3H3Q.jpg', 'eS1hP2VJOAN6hVMiA3KCCbhaVRYg1MvS/-ZoZlSbUbOMPtdVrOBurSxWUcH01Ks1q/TfjCNa31Ip9RFqkSAkYkcQ.jpg'],
    ['7C8kbuKoZqaWvqoUKrUNA9loDFLQJmwC/hnfdmKHwD1wzzrx_j3kdT6BTSmrljkU3/1u88gXyxx4daPzoo9hn8OA.jpg', 'MkvZ9leAeG0Cj0esEitJh6PrhsGuYTLl/ID2fLgVpVW2zJWNsUGYC1zwLwDIUbvEx/734IIimoIECEKHzDWz6wnA.jpg'],
    ['6WJ8RGCpd1VSCHpa-gR_WtIvqExASkGJ/hc6OgRB3-c_5QTeWD1S04haRpavxJclG/PyWO1bwfuyvuUehFi9hxFg.jpg', 'RjbFeTZtXfjnepAVq067XxE4vODilIVT/bknKwomz_GQkCTmbWXKzHrC4lWZsprth/IaVDccDUGTgJcjY3OrsS_Q.jpg'],
    ['1OyNOtxXt0ZGLcSUv4PjSUhnevGxFh8H/2fv9MkYw6ohoayCBz5o7nPS6pE3dDlID/MpueqtQPwPWStJUM-1Q8hA.jpg', '_aTnQ6_nozfhvBFG0W9I_wgOzuwtXH3c/jDBEM7tPDIMqxF_jGbfBzSKG9CIKvW1s/0lYl5Nmuc8ccUesmX2F1qA.jpg'],
    ['57tu-9fbKOZ-sVqggkvbIisQ70-HJDQR/GUoZBzDHmCYtmEMs8hjZFTKjqPgNRLxa/tricUpBssv9hpo4--Nu5Qw.jpg', 'tUFkJSwjzs_Irp_53B_Z0MSUc2-LeWVa/NOh8R4ylD7hEeskEDxdt_kvWV57y90rB/_WvJ6PPwup7SNYvaJfX_JA.jpg'],
    ['dtYi_I9s5OK0s4BhHl5rJtz33FWoSnDl/OIGv-an8NoxWClGphN-vcMLx1p-VHR0W/G-06ONldOwP8V0Aegix14A.jpg', 'RjSh1A-F3O7oV5cxVA2N9aaOlPFyzkuY/6wTZ10WieWNGFCxPrjQmyrH2KRe77eqr/qnDem7v-waRE16tAIzlPBQ.jpg'],
    ['x1nnAh2vgt9cUbnmrNx-DBt9m8E6Dbyx/CXNrVpkh27SjgpOE6OcGvVznU1fnmWw1/Er9GP_ucMGGYGH_QcTspAw.jpg', 'mJLnZY70vaGZkCT0UN83rjVd1OzquHMi/3E58Z-LI7m8g8WvlNpX98oCm6i4v8kKt/YB2mMhWNY3pzjKSvaXhx4g.jpg'],
    ['57tu-9fbKOZ-sVqggkvbItCnz0rQD-j8/z0W0ULlqGQx8lxGNxqdRq2me2ETatJDo/hsnnu4VghP59jgifGxT0xg.jpg', 'tUFkJSwjzs_Irp_53B_Z0HKLEWJlGISO/fbsuUMgGLFtUIXpNrTdNgDA6O03lmki7/EGKtJEqj8hNZeNkyr0B2Jw.jpg'],
    ['RqYvBhf_jdVKWzbtIrx84rImU1gqQMWy/Zoqfyfdes1nFWNptpRoiei4hAwWt7NFt/e6kvVBDPPzakEJY-eFXvGA.jpg', 'VzVtUibulU8xgOYtMqpzAyBivt8GRLDa/nQTk_Yhx0UNM74I0Td7JeCCGG8dRR5Am/ixeaeUFqL1OsaLoJs6v7wQ.jpg'],
    ['olJHB9EAauw3TBV7D-2r5H9LcpQGSgec/f7u_qX9YD49MiiFHZ2kFzUFaCXxPikXM/yMrDAu8uipcjBXGVXkJO6g.jpg', 'W2zeGDtC_S6HuuQ6wxfB5Yt7fh3KIBaP/x2WZE0JKVT2RQH6U7b0YoATiVYdAGVyd/p6-K8oAmaNYbyLKubb0-Jg.jpg'],
    ['yvkQyCsBpe6zJsS36UXqzLCAoSuX0gZh/a4TSw1h4eWzbi6xnfAng05FzO-YT7jIJ/-SNIkaeUFBgooAKeJd5fiw.jpg', 's4Cd4gAVUzda_Eqv-f6opOSzrQcOuIh3/G_UM6fFpo9yz3WjJZRfUbTjYxBaQ5fcN/44ik53-jawt_K3soPv82pQ.jpg'],
    ['ysQUfUgTi1Yw983PuKwKTAtBNwto0Mdj/Fm7tvkKjoCy4Wx68TrfEoKw_82NFMGmI/y8AVHxifHPivFRjnUgFZ7A.jpg', 'Hzk4tLyfJ_y3NN8yjfFN90DcPtDA_mJy/A-PmSq2NHqTN2Px8GaX2C5KgjYBMFJwG/JvLMuyBMQ3yBlD1ZuLhTjQ.jpg'],
    ['PdMJ2RqmIlrc_dg274V9aXPZlt3eYXe_/qJBEgTMtPb1l5jUAQ9DNo_f3A5Jm5r-3/ceeaFD2hwnHnFXdMub96-Q.jpg', 'JHWrb4jni9qjWRnza8H_Ri_YfXiK_aCW/xtNq7Lam7qZ5MaFz91FvCK95mNvUjkID/poXEA7eodU-O8kDHnZE9Qw.jpg'],
    ['CIOINEXf57-JV0w-UnrVhIs6NYZiFwZL/TlPw-ehFxXrXh3IDbcHQnqmA_V6YZJ6Q/yGHJJpwQ2ChANEU1ve4KYA.jpg', 'WHi_5gVoUMoXm8mRhKE3zRWA9P9i3BCN/cDbaJZq6Rtxzs8PtutFhrVrWxZrEAXAy/VX5huhCqqQWAxUIIneE3_w.jpg'],
    ['XX4STskyvxRubxPbjDsRcHHxoFFfAIuv/nfaTfJRa-hLBPj2ZopAUwLbEBy-XCbfC/5uHNWg8czLPJG6ZKyXFhBg.jpg', 'fK1dm71QFjyemmJM2_rJj54gGaV43A4o/dycR_ZaZOQbe3mjOgP2zmSXnEKothxDM/M_f0USNlrMbEsdkewudycA.jpg']
  ])
};

/* дополнительные портреты (лучшие из полной галереи) */
GALLERY.portrait.push(...pair([
  ['UGjjI32OMZIqqOeAr1-iLUuvVY0mIe0h/OyiZ4WuvxDK1Ilps6nOXFuKWL3V3Xygn/EwgMKtFEo2p8cXZegn9Pgg.jpg', 'vnCNRbzqvh0-kleA9sryLQN0Dv3upUUZ/nPEKiGgSqS7UGvHxMFgKl0dVRt22KTFf/LF7bJEzYBvb_zFhUrXqkUg.jpg'],
  ['tCVOJz_wj4nQsS4f3DRxSlwkISPWde55/OPQvm6kvSvH3ZQPTeYiQ-VmuXs5lJyY2/_vwKMUCHcshGjLnPbktIeQ.jpg', 'u9rIeuLLDlEcP0f8OVbfbZYblKMKWF3x/-4LHR15KRDtIUyS9V8LwAn8OQR-ufN9F/iM3xRj45m_0BRn3mLd3GpA.jpg'],
  ['0b61fN2JDXp9E_P3heAAxcJ7BlpAZR5r/GmEYncWifNRnyzGHXFvVhyzEbzsSoSWb/5ddKUMPTAoFH_PXeyEhoDA.jpg', 'IBPW3Y8zvYVIBgFKAiPBxAjWLw5HkA2Q/Hr-tlhaiGaMOodxG-BvbCe3fTNoNS0pv/nVPAiomwDrTkctB0pqCxYQ.jpg'],
  ['T6EdT7c2TxpCkk4aI0n3xNM_auwtu6xs/qX9E6onsMygPdr1JmTw6KzhB3nDoR9ho/AG85T4VUQZR2j7htgl4tiw.jpg', 'C8bNNuls24jlW41Hv6RZkiT26-c7D5vP/bX-qNr97Y9bw8bfvYcBU6jOS5btvNXr7/8-Q_xv7jN7ccUGyDWmHXTg.jpg'],
  ['DwjCzqplTrIANs_Bb6eQ6QNWBG8Xbeip/9_WOgbPa8jJTt5WgITkEOs9iK6KLvfcy/0KddfOVMTBx3p9-RXrMv8w.jpg', 'Fn79CcdoCpe4KUyiRtarOfKE4ym03rQP/hBmBUAu9wnZ2MiyBEDv-kRutWACdicQz/zNLgIhFiseOhU3xbFGGBQw.jpg'],
  ['V0z51dbtlytow4HEy8kSgfqtVvDJ_i_M/gQ4GprEFMeT3f4REW3j_4CqdHeA4J6W_/pQM7si7cKipMsmTv_RRBWg.jpg', 'pyYEm4zU1vR7o01-gz68eoiSLYmgIfCf/w0LeJ6hcDKLDwytf9Mf7zHgsWgaOzBW2/PhbAjj5FCyMY883RlTYL2g.jpg'],
  ['qiSZnYX9cRJ7rhWToDFXw7r0zIWL9fp5/zrhxiisBgQ7QSbLCcChMQaIsrBfEQECX/fSlmPWbckpUgrOPsXsHg9A.jpg', 'VJP4QMz8Pa-RuWQLeYaF3MwqoCZD8Frq/ZA-f9Sq-3bsKpDyiBXoDq3LtfSK4f74D/G-j_tqWvwfD4v_lY8e1YLg.jpg'],
  ['G1MWYJe5HErx1m6p29lgMOkLu1oQ20Kx/ghG2U0WyVz34NhaUVGQVy_4N-36pNmVq/kkurmiAzHEqTVr0UNwNzJQ.jpg', 'oULoTHFDmf3S5cliq7R43qbGOv3q_bCA/CnugvUxSbC8lKVDt7KcsSXmDVMp1OccF/dyWgU2r5P0BhfDghfCCZAg.jpg'],
  ['r3a66e8IKqajEeZp6mMEsfR9-fA9Sx39/Wx3I7SEDTknv4qRgKLwAWOm5tMgdP1U4/A8XyWlEfyGjHBmRb3B0bIg.jpg', 'eSHuMMGCnAah7lJNx97E42ExHlwtytbH/603RGjQOvCco8fbfffed3pPxrJ5Sz6cX/UsDkJ7Hm1_hvzUju5EIPKQ.jpg'],
  ['T6EdT7c2TxpCkk4aI0n3xMZjtUr0kcuC/kz9GjJc4t7spAbUwvzNEdWL6wb6jEQA1/u6Sk3ncpUjeTGttwkVg4fw.jpg', 'C8bNNuls24jlW41Hv6RZkpop45AAkl_-/qhjpV5tYYJyO_wV_jMHZ9VECMgpGK-c1/ZUnkwcdKPiXx4NSUvHxINw.jpg'],
  ['9pau_oiOOj4ocB1Rli0fpJsXThTH11a6/aG6WAlGmAE8Syu6MWqG8a3xE508fzxsd/D93eL_Y5aQ7Rr0LN7LEqkg.jpg', 'j971LD7Bj4eEbOa4lL7NPMbdDV_miuQk/5uH3ofxT30pbW_didpzK1lEW6XFw5Ime/FeKw-Ipca_uYVwl29S1L-A.jpg'],
  ['v4shtWp6AiDfh84oJ8TJeyqSNAe6WsM_/P0RcgDwJREadyvEoY_Sp4uftMj9cEE64/QfIeKPdRYJzZK-g1f0wyKg.jpg', 'IqKbAvm54T882_xjVoczfKBEj3G14ghd/Tj_J8Q4Y_o-N4FlBgR2qRrRQMlXYN8pK/aGTzwdDo3Vovjt78JmTnQg.jpg'],
  ['xXRS3F8wuJVRhU16X0M4lYGazC6S-CRm/njmkgMG49Psc-jziLU2HyPOy_y6Ccx4R/e0H7jT6Ewx85f4yAXAvpTw.jpg', 'fB2Bfj0ADoD2PeGIIeTiRua5ctjzc_TK/sACqYwB7Tf-plBngRcMmGUl5zuTumaII/gvGasS02NNTDA8e3vKkpKA.jpg'],
  ['be4xEy7woGXXMYeqzb4u_OtfRiXsKua7/wivTaQt8lQvpiqys73VdUgATR1sMsiTK/3hq_jGLhElmJGhzx6QvE9A.jpg', '579BwQzq9zBfIJsHfKiSfU5lMs1-GBBh/5tJWBi1ktIjEda5n4L7j4w_C5Tx1KlUn/ve9Ox362LiZJ1dGYuXI2tg.jpg']
]));

/* избранное: [галерея, номер кадра] — порядок показа на главной */
const BEST = [['portrait',26],['portrait',3],['portrait',30],['portrait',37],['portrait',10],['portrait',14],['portrait',31],['portrait',34],['portrait',33],['portrait',21],['portrait',36],['portrait',29],['portrait',28],['report',5],['portrait',35],['portrait',38],['portrait',24],['report',19]];

const MEDIA = [
  ['Всероссийская выставка «Фото года» MFamilia', '2025', ML + 'EpJ7UjlS9fZ/Qegsaxw-XPQYQvO_IznrQbfixt5touTa/mD6iVQaC3P1ndvtWhEVBdQ.jpg'],
  ['Bold & Beyond Portrait', 'Issue 801, апрель 2026', ML + 'Oqk8gZcNQ42/zBZYzFsPsmKb6rk3EM6AWJRCFJNQKV2n/gcRpeBMMr_cKS3srxdHbQg.png'],
  ['FIGGI Portrait', 'Issue 2121', ML + 'JjTeBmgM2EF/Hs5nIKkBt-6AQXrdGxL9eB3Tjw4mRiJa/tqTlKQeulwJ3J5yBbBcoww.jpg'],
  ['Magazine Artells', '2026', ML + 'KZPpbAPiZTG/AnGBuvksf8UPhK7ygz6R-cEO-nioNI7Z/f7w3m79QEZ8fCXXyflkzxA.jpg'],
  ['Moveux Magazine', 'весна 2026', ML + 'AkEecYFpoI4/Gv5A1WKqdkpxWCxM5YwUuGVmx8x4LhOT/YDgKcdwNs8BRDepW4iDz6g.jpg'],
  ['Marika', 'журнал', ML + 'BKtTt-AFKqC/3xmyqp7z7vFWr_w8TameAqC8LHCKJg1H/NfdjFb_xP5q8g6tHsGqmUA.jpg'],
  ['Beautica', 'журнал', ML + 'FY5BC0EzWKE/LE9RZ1uGBReVEhNHdWZm1XDqvrTyvlVu/aWg97pvNJLyERp9ym2epuw.jpg'],
  ['Le Desir', 'журнал', ML + 'PIzV1SvK18r/diOoLvtkEQzg6Hb0gKPgwrp6e1RnGV0B/fAgrLbgwirOJUIqqcAxyeg.png'],
  ['Bold & Beyond', 'журнал', ML + 'P-_Da-F06cA/8K3BmU_on-d1NUJ86QMGZaUf0wT85EFf/dGtio2cL4IZZXmqI1cgh0Q.png'],
  ['Charisma', 'журнал', ML + 'GFrNWFG7eFK/DwIvfzAYlumOJH62RruQxyt18-UgKfYK/lLrQ2CaEy7sPI0y2sz1iFQ.png'],
  ['«Наследие в объективе»', 'фотоконкурс', W + 'XEFEvE-Nu381pOR4oV5MYaKedzTrz-K0/ZHg_OJcJMp_XDHwTr00OuZne6s3uULET/lHuC_DlsXln8vCKqwwdPLnnMIAzKo6DW/TWhOwCuopQqrPk6poUM5w5Ri1ws-SZJB/-vBUgiUuOLaQ_znfZ0ZTvA.png'],
  ['Magazine Artells', 'журнал', ML + 'HoLPPod_ASh/xiMEG4tixId60EdrRj6qJDQlIC9Arhtb/mzSrKX7_zJYnlr55OiXJkA.jpg'],
  ['UA Models', 'журнал', ML + 'PD_aFw0K0PC/itV7QI2xjmqf5t-AvKk0-QA2np4gNNqf/RgmnBU1Sia_8-MOpkNlwgA.jpg'],
  ['My Small World', 'журнал', ML + 'PGTfxjYC3g-/Z2yRgBQEtjqLoB3xnTgbgQrVO7leYHTw/t4VMZ-mUuLyDQ7Tx6xuV2g.jpg'],
  ['Nature & Travel', 'ноябрь', ML + 'C7BbgSpGMG6/eceVKIgv3owHa2EgXWoC56wAiYsmPd9S/lxDnkM7QHQnENNBtAQfrKg.jpg'],
  ['UFoto', 'журнал', ML + 'E_I5LpfoGqT/iYOaShuaplUyFgShq-SLu3O9zYPv1fJV/trQCS8Qq6hy-ShL4glMEDw.jpg'],
  ['Hunter', 'журнал', ML + 'ACc_f07vCrN/AFG506UaBLZ3yCIPbb6Mgq17Hdr4LfE7/MgIlUowBdHE4ADlLEeUJ2Q.jpg'],
  ['Inframe', 'журнал', ML + 'BW-WmyNr5B0/wrUEIhuJh0OJc7eM7qF9OQKnyKwLcRih/Mi0swpsDx3QWGF_F3ULDXg.jpg'],
  ['Women’s Boxing', 'публикация', ML + 'J8rGSrbREM6/awYZsQiKZC5jx5wn_imF4rKqPfxVQ7kw/HxuolH9WxLeTVF9UlvS09A.jpg'],
  ['Charisma Retirth', 'журнал', ML + 'JuSCBN15YMj/yDqgk8Bm2hotGRaAS2aI4AM3OTDCV7RR/33K7-ntmqGQRVWSmRXDcAw.png'],
  ['City Architecture', 'публикация', ML + 'FuGIkGHCq7s/V8OTOkcKwSNwUqxSC-0AcTA6zxz-mUvA/vsCQtvO5ak0sKi3LS-piTQ.jpg']
];

const REVIEWS = [
  ['Ева', 'Фотограф с золотыми руками, воплотит любую задумку в жизнь, и даже лучше, чем вы ожидаете. Смело обращайтесь, не пожалеете, а результат будет стоить того.'],
  ['София', 'Нереально круто! Какое-то волшебство творилось во время съёмки, а результат превзошёл ожидания.'],
  ['Владислав', 'Вышел отличный репортаж нашего актёрского тренинга! Благодарю от лица нашей команды! Иван Майоров — большой фанат своего дела!'],
  ['Мария', 'Благодарю Ивана за оперативную и качественную работу. Все сроки соблюдены, результат был высоко оценён всей командой.'],
  ['Маргарита', 'Спасибо за осеннюю фотосессию. Каждый снимок передаёт красоту осени!'],
  ['Виктор', 'Спасибо за клиентоориентированность, много хороших и интересных фотографий.'],
  ['Тимоха', 'Я этого фотографа руки целовал, отвечаю: если даже я на его работах на человека похож, то я считаю, уровень просто высший.'],
  ['Степан', 'Просто замечательно, супер работа, спасибо!'],
  ['Виктория', 'Спасибо за классные фотографии с мероприятия!'],
  ['Андрей', 'Круто, спасибо!']
];

const PRICES = {
  portrait: [
    ['Минимум', '5 400 ₽', ['До 1 часа съёмки', '5 фото с глубокой ретушью', 'Лайт-ретушь остальных кадров', 'Готово через 14 дней']],
    ['Стандарт', '10 800 ₽', ['До 2 часов съёмки', '10 фото с глубокой ретушью', 'Лайт-ретушь остальных кадров', 'Скидка 10% на каждый следующий час', 'Готово через 14 дней'], true],
    ['Максимум', '21 600 ₽', ['До 4 часов съёмки', '15 фото с глубокой ретушью', 'Лайт-ретушь остальных кадров', 'Скидка 10% на каждый следующий час', 'Готово через 21 день']]
  ],
  report: [
    ['Экспресс', '6 000 ₽ / час', ['До 1 часа съёмки', '20 обработанных снимков', 'Онлайн-галерея для выбора', 'Скидка 10% на 2-й час', 'Выезд — 4 000 ₽', 'Готово через 14 дней']],
    ['Фестивальный', '43 000 ₽', ['До 7 часов съёмки', '200 обработанных снимков', 'Онлайн-галерея и слайд-шоу', '10 печатных фото 15×20 см', 'Выезд включён', 'Готово через 14 дней'], true],
    ['VIP', '61 000 ₽', ['До 10 часов съёмки', 'Обработка без ограничений', 'Онлайн-галерея и слайд-шоу', 'Видео-бэкстейдж, 1 минута', 'Выезд включён', 'Готово через 21 день']]
  ]
};

/* общие помощники */
const ARROW = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M4 12 12 4M5 4h7v7"/></svg>';
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const watchReveal = () => window._watch && window._watch();
const fadeIn = root => root.querySelectorAll('img').forEach(img => {
  const ok = () => img.classList.add('ld');
  img.complete && img.naturalWidth ? ok() : img.addEventListener('load', ok);
});

/* диафрагма для логотипа: 6 хорд, угол alpha задаёт раскрытие */
const irisPaths = (alpha, R = 88, rot = 0) => Array.from({ length: 6 }, (_, k) => {
  const a = (k * 60 + rot) * Math.PI / 180, b = a + alpha * Math.PI / 180;
  const p = t => (100 + R * Math.cos(t)).toFixed(2) + ' ' + (100 + R * Math.sin(t)).toFixed(2);
  return `<path d="M${p(a)} L${p(b)}"/>`;
}).join('');
