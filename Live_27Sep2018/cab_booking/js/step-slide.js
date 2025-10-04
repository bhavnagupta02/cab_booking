
// Tooltips Initialization
$(function () {
  $('[data-toggle="tooltip"]').tooltip()
})

// Steppers
$(document).ready(function () {
  var navListItems = $('div.setup-panel-2 div a'),
          allWells = $('.setup-content-2'),
          allNextBtn = $('.nextBtn-2'),
          allPrevBtn = $('.prevBtn-2');

  allWells.hide();

  navListItems.click(function (e) {
      e.preventDefault();
      var $target = $($(this).attr('href')),
              $item = $(this);

      if (!$item.hasClass('disabled')) {
          navListItems.removeClass('btn-amber').addClass('btn-blue-grey');
          $item.addClass('btn-amber');
          allWells.hide();
          $target.show();
          $target.find('input:eq(0)').focus();
      }
  });

  allPrevBtn.click(function(){
      var curStep = $(this).closest(".setup-content-2"),
          curStepBtn = curStep.attr("id"),
          prevStepSteps = $('div.setup-panel-2 div a[href="#' + curStepBtn + '"]').parent().prev().children("a");

          prevStepSteps.removeAttr('disabled').trigger('click');
  });

  allNextBtn.click(function(){
      var curStep = $(this).closest(".setup-content-2"),
          curStepBtn = curStep.attr("id"),
          nextStepSteps = $('div.setup-panel-2 div a[href="#' + curStepBtn + '"]').parent().next().children("a"),
          curInputs = curStep.find("input[type='text'],input[type='url']","input[type='password']"),
          isValid = true;

      $(".form-group").removeClass("has-error");
      for(var i=0; i< curInputs.length; i++){
          if (!curInputs[i].validity.valid){
              isValid = false;
              $(curInputs[i]).closest(".form-group").addClass("has-error");
          }
      }

      if (isValid)
          nextStepSteps.removeAttr('disabled').trigger('click');
  });

  $('div.setup-panel-2 div a.btn-amber').trigger('click');
});

/*Progress Bar JS*/

$(document).ready(function () {
/*Progress Bar For Step 1*/
  $('#nxtBtn-1').click(function (e) {
      /*$('.steps-step-2:first').removeClass('currentactive').addClass('prevactive');
      $('.steps-step-2 a:first').removeClass('currentactive').addClass('prevactive');*/
      var pickuploc = $.trim($('#pickuploc').val());
       if (pickuploc === '') {
        return false;
    }
    else{
      $('.steps-step-2:first').removeClass('currentactive').addClass('prevactive');
      $('.steps-step-2 a:first').removeClass('currentactive').addClass('prevactive');
      if (!$('#PDa').hasClass('currentactive')) {
          $('#stp2').addClass('currentactive').removeClass('disable');
          $('#PDa').addClass('currentactive');
          $('#TaC').removeClass('currentactive');
          $("#BI span").html("10%");
          /*$('#BI span').show();*/
      }
     // alert(1);
    }
  });
  $('#prevBtn-1').click(function (e) {
      if (!$('#BI').hasClass('currentactive')) {
          $('#stp1').addClass('currentactive').removeClass('prevactive');
          $('#BI').addClass('currentactive').removeClass('prevactive');
          $('#PDa').removeClass('currentactive').addClass('disable');
          $('#stp2').removeClass('currentactive').addClass('disable');
          $('#BI i').show();
          /*$('#BI span').hide();*/
          $("#BI span").html("0%");
      }
      //alert(11);
  });

/*Progress Bar For Step 2*/
  $('#nxtBtn-2').click(function (e) {
    var dropoffloc = $.trim($('#dropoffloc').val());
    if (dropoffloc === '') {
      return false;
    }
    else{
      if (!$('#TaC').hasClass('currentactive')) {
          $('#TaC').addClass('currentactive').removeClass('disable');
          $('#stp3').addClass('currentactive').removeClass('disable');
          $('#PDa').addClass('prevactive').removeClass('currentactive');
          $('#stp2').addClass('prevactive').removeClass('currentactive');
          $('#PDa span').show();
          $('#BI span').hide();
      }
     // alert(2);
    }
  });
  $('#prevBtn-2').click(function (e) {
      if (!$('#PDa').hasClass('currentactive')) {
          $('#stp2').addClass('currentactive').removeClass('prevactive');
          $('#PDa').addClass('currentactive').removeClass('prevactive');
          $('#TaC').removeClass('currentactive').addClass('disable');
          $('#stp3').removeClass('currentactive').addClass('disable');
          $('#PDa i').show();
          $('#PDa span').hide();
          $('#BI span').show();
      }
      //alert(12);
  });

/*Progress Bar For Step 3*/
  $('#nxtBtn-3').click(function (e) {
      /*var ServiceType = $.trim($('#ServiceType').val());
      var PickUpDate = $.trim($('#PickUpDate').val());
      var PickUpTime = $.trim($('#PickUpTime').val());
      if (ServiceType === '' && PickUpDate === '' && PickUpTime === '') {
        alert('Please enter ServiceType, PickUpDate and PickUpTime.');
        return false;
      }
      else{*/
      if (!$('#Fns').hasClass('currentactive')) {
          $('#Fns').addClass('currentactive').removeClass('disable');
          $('#stp4').addClass('currentactive').removeClass('disable');
          $('#TaC').addClass('prevactive').removeClass('currentactive');
          $('#stp3').addClass('prevactive').removeClass('currentactive');
          $('#TaC span').show();
          $('#PDa span').hide();
      }
      //alert(3);
    /*}*/
  });
  $('#prevBtn-3').click(function (e) {
      if (!$('#TaC').hasClass('currentactive')) {
          $('#stp3').addClass('currentactive').removeClass('prevactive');
          $('#TaC').addClass('currentactive').removeClass('prevactive');
          $('#Fns').removeClass('currentactive').addClass('disable');
          $('#stp4').removeClass('currentactive').addClass('disable');
          $('#TaC i').show();
          $('#TaC span').hide();
          $('#PDa span').show();
      }
      //alert(13);
  });

/*Progress Bar For Step 4*/
  $('#nxtBtn-4').click(function (e) {
   
      if (!$('#ResOv').hasClass('currentactive')) {
          $('#ResOv').addClass('currentactive').removeClass('disable');
          $('#stp4a').addClass('currentactive').removeClass('disable');
          $('#Fns').addClass('prevactive').removeClass('currentactive');
          $('#stp4').addClass('prevactive').removeClass('currentactive');
          $('#Fns span').show();
          $('#TaC span').hide();
      }
     // alert(4);
      
  });
  $('#prevBtn-3a').click(function (e) {
      if (!$('#Fns').hasClass('currentactive')) {
          $('#stp4').addClass('currentactive').removeClass('prevactive');
          $('#Fns').addClass('currentactive').removeClass('prevactive');
          $('#ResOv').removeClass('currentactive').addClass('disable');
          $('#stp4a').removeClass('currentactive').addClass('disable');
          $('#Fns i').show();
          $('#Fns span').hide();
          $('#TaC span').show();
      }
      //alert(14);
  });


/*Progress Bar For Step 5 New*/
  $('#nxtBtn-4a').click(function (e) {
      var ROFirstName = $.trim($('#ROFirstName').val());
      var ROLastName = $.trim($('#ROLastName').val());
      var ROCompanyName = $.trim($('#ROCompanyName').val());
      var ROPhone = $.trim($('#ROPhone').val());
      var ROEmail = $.trim($('#ROEmail').val());
      var ROPass = $.trim($('#ROPass').val());
      if (ROFirstName === '' && ROLastName === '' && ROCompanyName === '' && ROPhone === '' && ROEmail === '' && ROPass === '') {
        return false;
      }
      else{
      if (!$('#Vhcl').hasClass('currentactive')) {
          $('#Vhcl').addClass('currentactive').removeClass('disable');
          $('#stp5').addClass('currentactive').removeClass('disable');
          $('#ResOv').addClass('prevactive').removeClass('currentactive');
          $('#stp4a').addClass('prevactive').removeClass('currentactive');
          $('#ResOv span').show();
          $('#Fns span').hide(); 
      }
     // alert(44);
    }
  });
  $('#prevBtn-4').click(function (e) {
      if (!$('#ResOv').hasClass('currentactive')) {
          $('#stp4a').addClass('currentactive').removeClass('prevactive');
          $('#ResOv').addClass('currentactive').removeClass('prevactive');
          $('#Vhcl').removeClass('currentactive').addClass('disable');
          $('#stp5').removeClass('currentactive').addClass('disable');
          $('#ResOv span').hide();
          $('#Fns span').show();
      }
      //alert(144);
  });

/*Progress Bar For Step 5*/
  $('#nxtBtn-5').click(function (e) {
      
      if (!$('#LgReg').hasClass('currentactive')) {
          $('#LgReg').addClass('currentactive').removeClass('disable');
          $('#stp6').addClass('currentactive').removeClass('disable');
          $('#Vhcl').addClass('prevactive').removeClass('currentactive');
          $('#stp5').addClass('prevactive').removeClass('currentactive');
          $('#Vhcl span').show();
          $('#ResOv span').hide();
      }
     // alert(5);
  });
  $('#prevBtn-5').click(function (e) {
      if (!$('#Vhcl').hasClass('currentactive')) {
          $('#stp5').addClass('currentactive').removeClass('prevactive');
          $('#Vhcl').addClass('currentactive').removeClass('prevactive');
          $('#LgReg').removeClass('currentactive').addClass('disable');
          $('#stp6').removeClass('currentactive').addClass('disable');
          $('#Vhcl i').show();
          $('#Vhcl span').hide();
          $('#ResOv span').show();
      }
      //alert(15);
  });

/*Progress Bar For Step 6*/
  $('#nxtBtn-6').click(function (e) {
      var EmailUser = $.trim($('#EmailUser').val());
      var FirstName = $.trim($('#FirstName').val());
      var LastName = $.trim($('#LastName').val());
      var Phone = $.trim($('#Phone').val());
      var EmailAdd = $.trim($('#EmailAdd').val());
      if (EmailUser === '' && FirstName === '' && LastName === '' && Phone === '' && EmailAdd === '') {
        return false;
      }
      else{
      if (!$('#Fins').hasClass('currentactive')) {
          $('#Fins').addClass('currentactive').removeClass('disable');
          $('#stp7').addClass('currentactive').removeClass('disable');
          $('#LgReg').addClass('prevactive').removeClass('currentactive');
          $('#stp6').addClass('prevactive').removeClass('currentactive');
          $('#LgReg span').show();
          $('#Vhcl span').hide();
      }
      //alert(6);
    }
  });
  $('#prevBtn-6').click(function (e) {
      if (!$('#LgReg').hasClass('currentactive')) {
          $('#stp6').addClass('currentactive').removeClass('prevactive');
          $('#LgReg').addClass('currentactive').removeClass('prevactive');
          $('#Fins').removeClass('currentactive').addClass('disable');
          $('#stp7').removeClass('currentactive').addClass('disable');
          $('#LgReg i').show();
          $('#LgReg span').hide();
          $('#Vhcl span').show();
      }
      //alert(16);
  });

/*Progress Bar For Step 7*/
  $('#nxtBtn-7').click(function (e) {
      var NameOnCard = $.trim($('#NameOnCard').val());
      var CardNumber = $.trim($('#CardNumber').val());
      var CardExpiration = $.trim($('#CardExpiration').val());
      var CardCVV = $.trim($('#CardCVV').val());
      if (NameOnCard === '' || CardNumber === '' || CardExpiration === '' || CardCVV === '') {
        $('.stplast').css("border","1px solid #a94442");
        $('.stplasticn').css("border-left","1px solid #a94442");
        return false;
      }
      else{
      if (!$('#Fins').hasClass('disable')) {
          $('#Fins').addClass('prevactive').removeClass('currentactive');
          $('#stp7').addClass('prevactive').removeClass('currentactive');
          $('#Finsplus').addClass('currentactive').removeClass('disable');
          $('#stp8').addClass('currentactive').removeClass('disable');
          $('#prevBtn-6').addClass('btndisable');
          $('#Fins span').show();
          $('#LgReg span').hide();
      }
      //alert(7);
    }
  });
/*Progress Bar For Steps End*/

});