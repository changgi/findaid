/*!
 * samples.js — Findaid 표본 목록. 한빛기록관의 가상 기록군이다. 가상 기관·가상 인물.
 */

const KO_BAD = `계층,식별자,상위식별자,제목,생산자,범위와내용,시작연도,종료연도,접근조건,수량,비고
총류,HB,,한빛기록관 지역 기록군,한빛기록관,"2019년부터 2026년까지 한빛기록관이 수집하고 생산한 지역 관련 기록물 전체를 묶은 총류 기술이다.",2019,2026,공개,5계열,
계열,HB-01,HB,교육 사업 기록,,"기록관리 교육과 지역 기록교육 사업의 계획·운영·결과 기록물 일체를 담은 계열이다.",2024,2026,공개,2철,
철,HB-01-01,HB-01,2024년 기록관리 교육,,"2024년 기록관리 교육의 계획서와 명단, 결과 보고서, 만족도 조사 자료를 모은 철이다.",2024,2024,공개,5건,
건,HB-01-01-001,HB-01-01,2024년 교육 계획서,,"교육 목표와 일정, 대상 인원, 강사와 예산을 담은 계획 문서이다.",2024,2024,공개,,
건,HB-01-01-002,HB-01-01,2024년 교육 결과 보고서,,"교육 운영 결과와 참석 인원, 개선 의견을 정리한 결과 보고서이다.",2024,2024,공개,,
건,HB-01-01-002,HB-01-01,참석자 명단 사본,,"참석자 이름과 소속을 적은 명단으로 개인정보가 포함되어 있다.",2024,2024,비공개,,개인정보 포함
건,HB-01-01-003,HB-01-01,미정,,"2024년 교육 관련 추가 자료를 모아 둔 묶음이다.",2024,2024,공개,,
철,HB-01-02,HB-01,2025년 기록관리 교육,,"2025년 기록관리 교육의 기획안과 운영 결과, 참석자 만족도 조사 결과를 담은 철이다.",2025,2025,공개,2건,
건,HB-01-02-001,HB-01-02,교육 결과 보고서,,"2025년 교육 운영 결과와 참석 인원을 정리한 결과 보고서이다.",2025,2025,공개,,
건,IT-77,HB-01-02,교육 결과 보고서,,"2025년 교육 운영 결과와 참석 인원을 정리한 결과 보고서이다.",2025,2025,공개,,
계열,HB-02,HB,시설 기록,,"본관과 제2수장고의 시설 점검과 보수, 보존환경 측정 기록을 모은 계열이다.",2021,2026,공개,2철,
철,HB-02-01,HB-02,수장고 환경 측정,,"수장고의 온도와 습도, 유해가스 농도를 측정한 일지와 점검 결과를 모은 철이다.",2024,2021,공개,2건,
건,HB-02-01-001,HB-02-01,환경 측정 일지,,"수장고의 온도와 습도를 매일 측정해 적어 둔 일지이다.",2024,2024,공개,,
건,HB-02-01-002,HB-02-01,환경 측정 일지,,"수장고의 온도와 습도를 매일 측정해 적어 둔 일지이다.",2024,2024,공개,,
건,HB-02-01-003,HB-02-01,환경 점검 결과,,"수장고의 온도와 습도를 매일 측정해 적어 둔 일지이다.",2024,2024,공개,,
철,HB-02-02,HB-02,시설 보수 기록,,"본관 냉난방 설비와 전기 설비의 보수 공사 기록을 모은 철이다.",2022,2023,공개,1건,
건,HB-02-02-001,HB-02-02,냉난방 설비 보수,,"냉난방 설비 보수 공사의 견적서와 완료 보고를 담은 건이다.",2022,2023,공개,,
건,HB-02-09-001,HB-02-09,외부 위탁 점검,,"외부 업체에 위탁한 시설 점검 결과를 담은 자료이다.",2023,2023,공개,,
계열,HB-03,HB,구술 기록,,"지역 어르신의 구술을 채록한 음성 자료와 전사본을 모아 둔 계열이다.",2019,2023,비공개,1철,
철,HB-03-01,HB-03,구술 채록 전사본,,"구술 채록 음성을 받아 적은 전사본과 면담 기록을 모은 철이다.",2019,2023,비공개,1건,
건,HB-03-01-001,HB-03-01,구술 채록 전사본 1,,"어르신 한 분의 구술을 받아 적은 전사본 한 건이다.",2019,2019,공개,,
건,HB-03-02,HB-03,구술 채록 음성,,"구술 채록 음성 파일과 녹취 메모를 담은 건이다.",2020,2020,비공개,,
계열,HB-04,HB,행정 기록,,"기관 운영과 관련한 주요 회의와 결재 기록을 모아 둔 계열이다.",2021,2026,공개,2철,
철,HB-04-01,HB-04,기록관리위원회 회의록,,"기록관리위원회의 회의 개최와 안건, 심의 결과를 담은 회의록 철이다.",2021,2026,공개,2건,
건,HB-04-01-001,HB-04-01,2024년 제1회 회의록,,"2024년 제1회 기록관리위원회의 안건과 심의 결과를 담았다.",2024,2024,,
건,HB-04-01-002,HB-04-01,2028년 제2회 회의록,,"2028년 제2회 기록관리위원회의 안건과 심의 결과를 담았다.",2028,2028,공개,,
철,HB-04-02,HB-04,주요 결재 기록,,"기관장의 결재를 받은 주요 문서의 결재 기록을 모은 철이다.",2021,2026,공개,1건,
건,HB-04-02-001,HB-04-02,기관 운영 규정 개정,,"기관 운영 규정 개정안과 그 결재 기록을 담은 건이다.",2018,2018,공개,,
계열,HB-05,HB,연구 기록,,"지역 기록 연구 과제의 계획서와 결과물을 모아 둔 계열이다.",2022,2025,공개,,`;

const KO_CLEAN = `계층,식별자,상위식별자,제목,생산자,범위와내용,시작연도,종료연도,접근조건,수량,비고
총류,HB,,한빛기록관 지역사 기록군,한빛기록관,"2019년부터 2026년까지 한빛기록관이 수집하고 생산한 지역사 관련 기록물 전체를 묶은 총류 기술이다.",2019,2026,공개,5계열,
계열,HB-01,HB,교육 사업 기록,,"기록관리 교육과 지역 기록교육 사업의 계획과 운영, 결과 기록물을 담은 계열이다.",2024,2026,공개,2철,
철,HB-01-01,HB-01,2024년 기록관리 교육,,"2024년 기록관리 교육의 계획서와 결과 보고서, 참석자 명단을 모은 철이다.",2024,2024,공개,3건,
건,HB-01-01-001,HB-01-01,2024년 교육 계획서,,"교육 목표와 일정, 대상 인원, 강사와 예산을 담은 계획 문서이다.",2024,2024,공개,,
건,HB-01-01-002,HB-01-01,2024년 교육 결과 보고서,,"교육 운영 결과와 참석 인원, 개선 의견을 정리한 결과 보고서이다.",2024,2024,공개,,
건,HB-01-01-003,HB-01-01,2024년 교육 참석자 명단,,"교육에 참석한 직원의 이름과 소속을 적은 참석자 명단이다.",2024,2024,비공개,,"개인정보 포함, 2031년 공개예정"
철,HB-01-02,HB-01,2025년 기록관리 교육,,"2025년 기록관리 교육의 기획안과 운영 결과, 만족도 조사 결과를 담은 철이다.",2025,2025,공개,2건,
건,HB-01-02-001,HB-01-02,2025년 교육 기획안,,"2025년 교육의 목표와 일정, 교육 과정 편성을 담은 기획안이다.",2025,2025,공개,,
건,HB-01-02-002,HB-01-02,2025년 교육 만족도 조사,,"교육 참석자를 대상으로 한 만족도 조사 문항과 응답 집계 결과이다.",2025,2025,공개,,
계열,HB-02,HB,시설 기록,,"본관과 제2수장고의 시설 점검과 보수, 보존환경 측정 기록을 담은 계열이다.",2021,2026,공개,2철,
철,HB-02-01,HB-02,수장고 환경 측정,,"수장고의 온도와 습도, 유해가스 농도를 측정한 일지와 점검 결과를 모은 철이다.",2024,2024,공개,2건,
건,HB-02-01-001,HB-02-01,2024년 상반기 환경 측정 일지,,"2024년 상반기 수장고의 온도와 습도를 매일 측정해 적은 일지이다.",2024,2024,공개,,
건,HB-02-01-002,HB-02-01,2024년 하반기 환경 측정 일지,,"2024년 하반기 수장고의 온도와 습도를 매일 측정해 적은 일지이다.",2024,2024,공개,,
철,HB-02-02,HB-02,시설 보수 기록,,"본관 냉난방 설비와 전기 설비의 보수 공사 기록을 모은 철이다.",2022,2023,공개,1건,
건,HB-02-02-001,HB-02-02,냉난방 설비 보수,,"냉난방 설비 보수 공사의 견적서와 완료 보고를 담은 건이다.",2022,2023,공개,,
계열,HB-03,HB,구술 기록,,"지역 어르신의 구술을 채록한 음성 자료와 전사본을 모아 둔 계열이다.",2019,2023,비공개,1철,"개인정보 포함, 2031년 공개예정"
철,HB-03-01,HB-03,구술 채록 전사본,,"구술 채록 음성을 받아 적은 전사본과 면담 기록을 모은 철이다.",2019,2023,비공개,1건,"개인정보 포함, 2031년 공개예정"
건,HB-03-01-001,HB-03-01,구술 채록 전사본 1,,"어르신 한 분의 구술을 받아 적은 전사본 한 건이다.",2019,2019,비공개,,"개인정보 포함, 2031년 공개예정"
계열,HB-04,HB,행정 기록,,"기관 운영과 관련한 주요 회의와 결재 기록을 모아 둔 계열이다.",2021,2026,공개,2철,
철,HB-04-01,HB-04,기록관리위원회 회의록,,"기록관리위원회의 회의 개최와 안건, 심의 결과를 담은 회의록 철이다.",2021,2026,공개,2건,
건,HB-04-01-001,HB-04-01,2024년 제1회 회의록,,"2024년 제1회 기록관리위원회의 안건과 심의 결과를 담았다.",2024,2024,공개,,
건,HB-04-01-002,HB-04-01,2025년 제1회 회의록,,"2025년 제1회 기록관리위원회의 안건과 심의 결과를 담았다.",2025,2025,공개,,
철,HB-04-02,HB-04,주요 결재 기록,,"기관장의 결재를 받은 주요 문서의 결재 기록을 모은 철이다.",2021,2026,공개,1건,
건,HB-04-02-001,HB-04-02,기관 운영 규정 개정,,"기관 운영 규정 개정안과 그 결재 기록을 담은 건이다.",2024,2024,공개,,
계열,HB-05,HB,연구 기록,,"지역 기록 연구 과제의 계획서와 결과물을 모아 둔 계열이다.",2022,2025,공개,1철,
철,HB-05-01,HB-05,지역 기록 연구 보고서,,"지역 기록 연구 과제의 중간 보고서와 최종 결과 보고서를 모은 철이다.",2024,2025,공개,1건,
건,HB-05-01-001,HB-05-01,지역 기록 연구 최종 보고,,"지역 기록 연구 과제의 최종 결과와 활용 방안을 정리한 보고서이다.",2025,2025,공개,,`;

const EN_BAD = `level,identifier,parent,title,creator,scope,start,end,access,extent,note
Fonds,HB,,Hanbit Archives regional records,Hanbit Archives,"The whole body of regional records collected and created by Hanbit Archives from 2019 to 2026, described at fonds level.",2019,2026,Open,5 series,
Series,HB-01,HB,Education programmes,,"Records of records-management training and regional archive education: plans, delivery and results.",2024,2026,Open,2 files,
File,HB-01-01,HB-01,2024 records-management training,,"Plans, attendance lists, result reports and satisfaction surveys of the 2024 records-management training.",2024,2024,Open,5 items,
Item,HB-01-01-001,HB-01-01,2024 training plan,,"Planning document with the training objectives, schedule, audience, instructors and budget.",2024,2024,Open,,
Item,HB-01-01-002,HB-01-01,2024 training result report,,"Result report summarising delivery, attendance and suggestions for improvement.",2024,2024,Open,,
Item,HB-01-01-002,HB-01-01,Attendance list copy,,"List of attendees with names and units; it contains personal information.",2024,2024,Closed,,Contains personal information
Item,HB-01-01-003,HB-01-01,TBD,,"Additional material about the 2024 training kept together as one bundle.",2024,2024,Open,,
File,HB-01-02,HB-01,2025 records-management training,,"The 2025 training plan, delivery results and attendee satisfaction survey results.",2025,2025,Open,2 items,
Item,HB-01-02-001,HB-01-02,Training result report,,"Result report summarising the delivery and attendance of the 2025 training.",2025,2025,Open,,
Item,IT-77,HB-01-02,Training result report,,"Result report summarising the delivery and attendance of the 2025 training.",2025,2025,Open,,
Series,HB-02,HB,Facilities,,"Records of building inspection, repair and preservation-environment measurement for the main building and store 2.",2021,2026,Open,2 files,
File,HB-02-01,HB-02,Store environment measurement,,"Daily logs and inspection results measuring temperature, humidity and pollutant gases in the store.",2024,2021,Open,2 items,
Item,HB-02-01-001,HB-02-01,Environment log,,"A daily log recording the temperature and humidity of the store.",2024,2024,Open,,
Item,HB-02-01-002,HB-02-01,Environment log,,"A daily log recording the temperature and humidity of the store.",2024,2024,Open,,
Item,HB-02-01-003,HB-02-01,Inspection result,,"A daily log recording the temperature and humidity of the store.",2024,2024,Open,,
File,HB-02-02,HB-02,Facility repair records,,"Repair records for the heating, ventilation and electrical systems of the main building.",2022,2023,Open,1 item,
Item,HB-02-02-001,HB-02-02,HVAC repair,,"Quotation and completion report for the heating and ventilation repair works.",2022,2023,Open,,
Item,HB-02-09-001,HB-02-09,Outsourced inspection,,"Results of a facility inspection carried out by an external contractor.",2023,2023,Open,,
Series,HB-03,HB,Oral history,,"Audio recordings and transcripts of oral history interviews with local elders.",2019,2023,Closed,1 file,
File,HB-03-01,HB-03,Oral history transcripts,,"Transcripts and interview notes made from the oral history audio recordings.",2019,2023,Closed,1 item,
Item,HB-03-01-001,HB-03-01,Oral history transcript 1,,"A transcript of one elder's oral history interview.",2019,2019,Open,,
Item,HB-03-02,HB-03,Oral history audio,,"Audio files and recording notes of the oral history interviews.",2020,2020,Closed,,
Series,HB-04,HB,Administration,,"Records of major meetings and approvals relating to the operation of the institution.",2021,2026,Open,2 files,
File,HB-04-01,HB-04,Records committee minutes,,"Minutes recording meetings, agenda items and decisions of the records management committee.",2021,2026,Open,2 items,
Item,HB-04-01-001,HB-04-01,2024 first meeting minutes,,"Agenda items and decisions of the first records committee meeting of 2024.",2024,2024,,
Item,HB-04-01-002,HB-04-01,2028 second meeting minutes,,"Agenda items and decisions of the second records committee meeting of 2028.",2028,2028,Open,,
File,HB-04-02,HB-04,Key approvals,,"Approval records of major documents signed by the head of the institution.",2021,2026,Open,1 item,
Item,HB-04-02-001,HB-04-02,Revision of operating rules,,"Draft revision of the operating rules and its approval record.",2018,2018,Open,,
Series,HB-05,HB,Research,,"Plans and outputs of regional records research projects carried out by the institution.",2022,2025,Open,,`;

const EN_CLEAN = `level,identifier,parent,title,creator,scope,start,end,access,extent,note
Fonds,HB,,Hanbit Archives regional history records, Hanbit Archives,"The whole body of regional-history records collected and created by Hanbit Archives from 2019 to 2026, described at fonds level.",2019,2026,Open,5 series,
Series,HB-01,HB,Education programmes,,"Records of records-management training and regional archive education: plans, delivery and results.",2024,2026,Open,2 files,
File,HB-01-01,HB-01,2024 records-management training,,"Plans, result reports and attendance lists of the 2024 records-management training.",2024,2024,Open,3 items,
Item,HB-01-01-001,HB-01-01,2024 training plan,,"Planning document with the training objectives, schedule, audience, instructors and budget.",2024,2024,Open,,
Item,HB-01-01-002,HB-01-01,2024 training result report,,"Result report summarising delivery, attendance and suggestions for improvement.",2024,2024,Open,,
Item,HB-01-01-003,HB-01-01,2024 training attendance list,,"Names and units of the staff who attended the training, kept as an attendance list.",2024,2024,Closed,,Contains personal information; release scheduled for 2031
File,HB-01-02,HB-01,2025 records-management training,,"The 2025 training plan, delivery results and attendee satisfaction survey results.",2025,2025,Open,2 items,
Item,HB-01-02-001,HB-01-02,2025 training plan,,"The 2025 training objectives, schedule and course design in one plan.",2025,2025,Open,,
Item,HB-01-02-002,HB-01-02,2025 satisfaction survey,,"Survey questions and response tallies collected from the training attendees.",2025,2025,Open,,
Series,HB-02,HB,Facilities,,"Records of building inspection, repair and preservation-environment measurement for the main building and store 2.",2021,2026,Open,2 files,
File,HB-02-01,HB-02,Store environment measurement,,"Daily logs and inspection results measuring temperature, humidity and pollutant gases in the store.",2024,2024,Open,2 items,
Item,HB-02-01-001,HB-02-01,First-half 2024 environment log,,"Daily temperature and humidity readings of the store in the first half of 2024.",2024,2024,Open,,
Item,HB-02-01-002,HB-02-01,Second-half 2024 environment log,,"Daily temperature and humidity readings of the store in the second half of 2024.",2024,2024,Open,,
File,HB-02-02,HB-02,Facility repair records,,"Repair records for the heating, ventilation and electrical systems of the main building.",2022,2023,Open,1 item,
Item,HB-02-02-001,HB-02-02,HVAC repair,,"Quotation and completion report for the heating and ventilation repair works.",2022,2023,Open,,
Series,HB-03,HB,Oral history,,"Audio recordings and transcripts of oral history interviews with local elders.",2019,2023,Closed,1 file,Contains personal information; release scheduled for 2031
File,HB-03-01,HB-03,Oral history transcripts,,"Transcripts and interview notes made from the oral history audio recordings.",2019,2023,Closed,1 item,Contains personal information; release scheduled for 2031
Item,HB-03-01-001,HB-03-01,Oral history transcript 1,,"A transcript of one elder's oral history interview.",2019,2019,Closed,,Contains personal information; release scheduled for 2031
Series,HB-04,HB,Administration,,"Records of major meetings and approvals relating to the operation of the institution.",2021,2026,Open,2 files,
File,HB-04-01,HB-04,Records committee minutes,,"Minutes recording meetings, agenda items and decisions of the records management committee.",2021,2026,Open,2 items,
Item,HB-04-01-001,HB-04-01,2024 first meeting minutes,,"Agenda items and decisions of the first records committee meeting of 2024.",2024,2024,Open,,
Item,HB-04-01-002,HB-04-01,2025 first meeting minutes,,"Agenda items and decisions of the first records committee meeting of 2025.",2025,2025,Open,,
File,HB-04-02,HB-04,Key approvals,,"Approval records of major documents signed by the head of the institution.",2021,2026,Open,1 item,
Item,HB-04-02-001,HB-04-02,Revision of operating rules,,"Draft revision of the operating rules and its approval record.",2024,2024,Open,,
Series,HB-05,HB,Research,,"Plans and outputs of regional records research projects carried out by the institution.",2022,2025,Open,1 file,
File,HB-05-01,HB-05,Regional records research report,,"Interim and final reports of the regional records research project.",2024,2025,Open,1 item,
Item,HB-05-01-001,HB-05-01,Regional records research final report,,"Final results and uses of the regional records research project in one report.",2025,2025,Open,,`;

export function sample(kind, lang = "ko") {
  const en = lang === "en";
  if (kind === "clean") return en ? EN_CLEAN : KO_CLEAN;
  return en ? EN_BAD : KO_BAD;
}
