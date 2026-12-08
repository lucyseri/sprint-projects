//common
$('#aside-include').load('html/slide-menu.html', function(){
  //slide menu expand or collapse
  $('aside .nav-wrap .logo button').click(function(){
    $(this).toggleClass('collapse');
    $('#wrap').toggleClass('menu-collapse');
    const summaryHalfWidth = $('figure.lecture-category .chart-con').outerWidth();
    $('figure.average-length .chart-con .inner').css('max-width', summaryHalfWidth+'px');
  });
  //nav drop down sub menu
  $('aside nav ul.depth1>li button.drop-down').click(function(){
    $(this).parent().parent().toggleClass('down');
    if($(this).parent().parent().hasClass('down')){
      $(this).parent().parent().find('ul.depth2').stop().slideDown(300);
      $(this).parent().parent().siblings().find('ul.depth2').stop().slideUp(300);
      $(this).parent().parent().siblings().removeClass('down');
    }else{
      $(this).parent().parent().find('ul.depth2').stop().slideUp(300);
    }
  });
});
$('#header-include').load('html/header.html', function(){});
//summary section
const currentMonthSpan = document.querySelectorAll('span.current-month');
const lectureCountNumber = document.querySelector('dl.lecture-count dd span.number');
const studentCountNumber = document.querySelector('dl.student-count dd span.number');
const freshmanCountNumber = document.querySelector('dl.freshman-count dd span.number');
const finishedRateNumber = document.querySelector('dl.finished-rate dd span.number');
const lectureCountChange = document.querySelector('dl.lecture-count dd span.change-num');
const studentCountChange = document.querySelector('dl.student-count dd span.change-num');
const freshmanCountChange = document.querySelector('dl.freshman-count dd span.change-num');
const finishedRateChange = document.querySelector('dl.finished-rate dd span.change-num');
currentMonthSpan.forEach((el)=>{
  let today = new Date();
  let currentMonth = today.getMonth()+1;
  el.innerText = currentMonth;
});
class SummaryNum{
  constructor(a, b, c, d){
    this.lectureNum = a
    this.studentNum = b
    this.freshmanNum = c
    this.finishedNum = d
  }
  numInput(){
    lectureCountNumber.innerText = Number(this.lectureNum).toLocaleString('ko-KR');
    studentCountNumber.innerText = Number(this.studentNum).toLocaleString('ko-KR');
    freshmanCountNumber.innerText = Number(this.freshmanNum).toLocaleString('ko-KR');
    finishedRateNumber.innerText = `${this.finishedNum}%`;
  }
}
const currentMonthNum = new SummaryNum('324', '12842', '251', '46.5');
currentMonthNum.numInput();
class SummaryChange{
  constructor(a, b, c, d){
    this.lectureChange = a
    this.studentChange = b
    this.freshmanChange = c
    this.finishedChange = d
  }
  changeInput(){
    if(Number(this.lectureChange)>=0){
      lectureCountNumber.parentElement.classList.add('up');
      lectureCountNumber.parentElement.classList.remove('down');
    }else{
      lectureCountNumber.parentElement.classList.add('down');
      lectureCountNumber.parentElement.classList.remove('up');
    }
    if(Number(this.studentChange)>=0){
      studentCountChange.parentElement.classList.add('up');
      studentCountChange.parentElement.classList.remove('down');
    }else{
      studentCountChange.parentElement.classList.add('down');
      studentCountChange.parentElement.classList.remove('up');
    }
    if(Number(this.freshmanChange)>=0){
      freshmanCountChange.parentElement.classList.add('up');
      freshmanCountChange.parentElement.classList.remove('down');
    }else{
      freshmanCountChange.parentElement.classList.add('down');
      freshmanCountChange.parentElement.classList.remove('up');
    }
    if(Number(this.finishedChange)>=0){
      finishedRateChange.parentElement.classList.add('up');
      finishedRateChange.parentElement.classList.remove('down');
    }else{
      finishedRateChange.parentElement.classList.add('down');
      finishedRateChange.parentElement.classList.remove('up');
    }
    lectureCountChange.innerText = `${this.lectureChange.replace('-', '')}%`;
    studentCountChange.innerText = `${this.studentChange.replace('-', '')}%`;
    freshmanCountChange.innerText = `${this.freshmanChange.replace('-', '')}%`;
    finishedRateChange.innerText = `${this.finishedChange.replace('-', '')}%`;
  }
}
const currentMonthChange = new SummaryChange('12.5', '-1.2', '-2.3', '11.4');
currentMonthChange.changeInput();
// recent lecture sec
const recentSecTbody = document.querySelector('section.recent-class-sec tbody');
let recentLectureArr = '';
class RecentLecture{
  constructor(a, b, c, d, e, f){
    this.name = a
    this.teacher = b
    this.category = c
    this.student = d
    this.date = e
    this.state = f
  }
  createTrFn(){
    let stateClass = '';
    if(this.state == '오픈예정'){
      stateClass = 'soon';
    }else if(this.state == '진행중'){
      stateClass = 'ongoing';
    }else if(this.state == '중단'){
      stateClass = 'stop';
    }else if(this.state == '임시저장'){
      stateClass = 'save';
    }
    recentLectureArr+=
    `<tr>
        <td><a href="#">${this.name}</a></td>
        <td>${this.teacher}</td>
        <td>${this.category}</td>
        <td>${this.student.toLocaleString('ko-KR')}</td>
        <td>${this.date}</td>
        <td><img src="img/state/${stateClass}.svg" alt="${this.state}"></td>
      </tr>`;
  }
};
const recentLectureList = [
  new RecentLecture('AI로 다시 그리는 디자인 툴 2027 UPDATE!! #일러스트 #포토샵 #피그마', '김펜툴', '디자인', '0', '2026.11.30', '오픈예정'),
  new RecentLecture('실전 프로젝트 완성 대용량 트래픽 아키텍처(MSA, EDA, CDC, CQRS)', '박배갠드', 'IT', '123', '2026.11.25', '진행중'),
  new RecentLecture('지금 바로 직장인 부업 7종, 퇴근 후 1시간 수익화 성공', '이부업업', '비지니스', '24', '2026.11.23', '중단'),
  new RecentLecture('컴퓨터활용능력 자격증 1급 취득부터 엑셀 마스터까지', '김브이룩업', '자격증', '245', '2026.11.23', '진행중'),
  new RecentLecture('원하는 감성은 무엇이든 아이패드 드로잉', '박드로잉', '취미', '0', '2026.11.22', '임시저장'),
  new RecentLecture('한번에 완벽 마스터 피그마에 대한 모든것', '김피그피그', '디자인', '63', '2026.11.21', '진행중')
];
for(let i = 0; i<recentLectureList.length; i++){
  recentLectureList[i].createTrFn();
};
recentSecTbody.innerHTML = recentLectureArr;
// average length line chart
let averageLengthlabels = [];
function getLast7Days(){
  let today = new Date();
  for(let i=6;i>=0;i--){
    let day = new Date(today);
    day.setDate(today.getDate()-i);
    let month = day.getMonth()+1;
    let date = day.getDate();
    averageLengthlabels.push(`${month}/${date}`);
  };
}
getLast7Days();
const newLearners = [110, 100, 132, 120, 160, 90, 72];
const allLearners = [45, 50, 40, 150, 90, 88, 60];
const ctx = document.getElementById('averageTimeChart');
const averageTimeChart = new Chart(ctx, {
  type: 'line',
  data: {
    labels: averageLengthlabels,
    datasets: [
      {
        label: '신규 수강생',
        data: newLearners,
        borderColor: '#B2ACF6',
        backgroundColor: '#B2ACF6',
        borderWidth: 2.5,
        pointRadius: 3
      },
      {
        label: '전체 수강생',
        data: allLearners,
        borderColor: '#FAC58A',
        backgroundColor: '#FAC58A',
        borderWidth: 2.5,
        pointRadius: 3
      }
    ]
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,

    interaction: {
      mode: 'index',
      intersect: false
    },

    plugins: {
      legend: {
        display: false,
      }
    },
    scales: {
      y: {
        beginAtZero: true
      }
    }
  }
});
//lecture category pie chart
const categoryLegendUl = document.querySelector('figure.lecture-category .legend ul');
let legendLiArr = [];
class CategoryObj{
  constructor(a, b, c, d){
    this.label = a
    this.percentage = b
    this.color = c
    this.count = d
  }
  legendCreateFn(){
    legendLiArr+=`
    <li>
      <strong>
        <span class="dot" style="background-color: ${this.color};"></span>
        ${this.label}
      </strong>
      <span class="num">${this.percentage}%(${this.count}개)</span>
    </li>`;
  }
};
const categoryData = [
  new CategoryObj('IT・프로그래밍', '34', '#F8D7D7', '102'),
  new CategoryObj('디자인', '32', '#FAC58A', '96'),
  new CategoryObj('비지니스', '12', '#FBED9F', '36'),
  new CategoryObj('자격증', '10', '#B7ED9C', '30'),
  new CategoryObj('취미', '8', '#9BD9FE', '24'),
  new CategoryObj('기타', '4', '#B2ACF6', '12')
];
for(let i=0; i<categoryData.length;i++){
  categoryData[i].legendCreateFn();
};
categoryLegendUl.innerHTML = legendLiArr;
const ctxCategory = document.getElementById('categoryChart');
const categoryChart = new Chart(ctxCategory, {
  type: 'doughnut',
  data: {
    labels: [
      categoryData[0].label, 
      categoryData[1].label, 
      categoryData[2].label, 
      categoryData[3].label, 
      categoryData[4].label, 
      categoryData[5].label
    ],
    datasets: [{
      data: [
        categoryData[0].percentage, 
        categoryData[1].percentage, 
        categoryData[2].percentage, 
        categoryData[3].percentage, 
        categoryData[4].percentage, 
        categoryData[5].percentage
      ],
      backgroundColor: [
        categoryData[0].color, 
        categoryData[1].color, 
        categoryData[2].color, 
        categoryData[3].color, 
        categoryData[4].color, 
        categoryData[5].color
      ],
      hoverOffset: 2
    }]
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false
      }
    }
  }
});
