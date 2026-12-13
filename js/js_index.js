//header - top menu : email copy btn
const menuEmailCopyBtn = document.querySelector('.top-menu button.copy-btn');
const email = 'serirucy@gmail.com';
menuEmailCopyBtn.addEventListener('click', async(e)=>{
  try{
    await navigator.clipboard.writeText(email);
    menuEmailCopyBtn.innerText = 'COPIED!';
    setTimeout(()=>{menuEmailCopyBtn.innerText = 'COPY?';}, 2000);
    return true;
  }catch(err){
    alert('복사에 실패했어요ㅠㅠ 드래그해서 다시 복사해주세요');
    return false;
  }
});
const menuGotoTopbtn = document.querySelector('.top-menu button.goto-top');
const topMenu = document.querySelector('.top-menu');
const sec00Top = document.querySelector('#project00').offsetTop;
window.addEventListener('scroll', function(e){
  const currentScrollY = this.window.scrollY;
  if(currentScrollY>=sec00Top){
    topMenu.classList.add('active');
  }else{
    topMenu.classList.remove('active');
  }
});
menuGotoTopbtn.addEventListener('click', function(){
  window.scrollTo({
    top: 0
  });
});
//section - design guide : color chip
const sec00ColorArr = ['#0F4F4D', '#176B68', '#DDF1EE', '#F1F8F6', '#E9957F', '#FEEBE6', '#252B2B', '#535B5B', '#687272', '#DDE3E1', '#FAF8F3', '#EFF2F1'];
const sec01ColorArr = ['#2D76E6', '#2D76E666', '#2D76E63d', '#2D76E614', '#41B088', '#41B08814', '#CB3737', '#CB373714', '#070B10', '#78889A', '#AAB2BF', '#F0F3F4', '#78889A14', '#192B40', '#F7FAFC', '#FFFFFF', '#E8EBED', '#F5F7FA'];
const sec00ColorChip = document.querySelectorAll('#project00 .design-con .guide-li .data span.color-chip');
const sec01ColorChip = document.querySelectorAll('#project01 .design-con .guide-li .data span.color-chip');
sec00ColorChip.forEach((el, idx)=>{
  el.innerText = sec00ColorArr[idx];
  el.style.backgroundColor = sec00ColorArr[idx];
});
sec01ColorChip.forEach((el, idx)=>{
  el.innerText = sec01ColorArr[idx];
  el.style.backgroundColor = sec01ColorArr[idx];
});
//footer copy btn
const copybtn = document.querySelector('footer a.email');
const copybtnTxt = document.querySelector('footer a.email span.hover-btn');
function copyChangeFn(){
  copybtnTxt.classList.add('copied');
};
copybtn.addEventListener('click', async(e)=>{
  try{
    e.preventDefault();
    await navigator.clipboard.writeText(email);
    copyChangeFn();
    setTimeout(()=>{copybtnTxt.classList.remove('copied');}, 2000);
  }catch(err){
    alert('복사에 실패했어요ㅠㅠ 드래그해서 다시 복사해주세요');
  }
});