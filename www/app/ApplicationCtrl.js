app.controller('ApplicationCtrl', function($rootScope, $scope, $http, $location, $window) {
    window.setTimeout(function() {
        $(window).scrollTop(0);
    }, 0);
    $rootScope.headerPage = '';
    $rootScope.intakePopup = false;
    $rootScope.nursingCarePopup = false;
    $rootScope.nursingNotePopup = false;
    $rootScope.patientfeedbackPopup = false;
    $scope.wardlist = {};
    $scope.patientlist = [];
	$scope.feedbacksubmitted = false;
    $rootScope.nurseCareShiftVal = '';
	
	$scope.wardlistdata = function() {
        $rootScope.headerPage = '';
        /*var internet = $rootScope.internetcheck();
        if (internet == false) {
            return false;
        }*/
        //$rootScope.loader = true;

        $http.get($rootScope.baseurl_main + '/ward.php', {timeout:20000}).then(function(responsedata) {
                $rootScope.loader = false;
                $scope.wardlist = responsedata.data;
                
            },
            function myError(response) {
				$rootScope.loader = false;
				if(localStorage.getItem('ward')){
					$scope.wardlist =  JSON.parse(localStorage.getItem('ward'));
				}else{
					//alert('Internal server error');
				}
            }
        );
    }
	$scope.wardlistdata();


    var date = new Date();
    var h = date.getHours() * 60; // => 9
    var m = date.getMinutes(); // =>  30
    var currentTime = parseInt(h) + parseInt(m);
    if (currentTime > 510 && currentTime <= 871) {
        $rootScope.nurseCareShiftVal = 'Shift1';
        $scope.shift1 = false;
        $scope.shift2 = true;
        $scope.shift3 = true;

    } else if (currentTime > 871 && currentTime <= 1229) {
        $rootScope.nurseCareShiftVal = 'Shift2';

        $scope.shift2 = false;
        $scope.shift1 = true;
        $scope.shift3 = true;


    } else if (currentTime > 1230 || currentTime <= 510) {
        $rootScope.nurseCareShiftVal = 'Shift3';

        $scope.shift3 = false;
        $scope.shift1 = true;
        $scope.shift2 = true;


    }


    $scope.get_patientlist = function(wardid, title) {

        $rootScope.wardid = wardid;
        $rootScope.wardtitle = title;
        $scope.patientlist = [];
        $location.path('/patientlist');
    }

    $scope.showSuccessMessage = function () {
        var successMessage = document.querySelector('.success-message');
        successMessage.style.display = 'block';

        // You can also add a delay to hide the success message after a few seconds
        setTimeout(function () {
            successMessage.style.display = 'none';
        }, 2000); // Hide the message after 3 seconds (adjust the delay as needed)
    }
    
	 $scope.getpatientlist = function() {
        //$rootScope.headerPage = $rootScope.wardtitle + '-' + 'Patient List';
        /*var internet = $rootScope.internetcheck();
        if (internet == false) {
            return false;
        }*/
        $rootScope.loader = true;
        $http.get($rootScope.baseurl_main + '/get_patient.php?ward_id=' + $rootScope.wardid, {timeout:20000}).then(function(responsedata) {
            $rootScope.loader = false;
                $scope.patientlist = responsedata.data;
				$rootScope.loader = false;
				$rootScope.patientid = '';
				$rootScope.patientName = '';
				//$location.path('/patientfeedback');
				$(window).scrollTop(0);
			/*angular.forEach($scope.patientlist.paitent,function (value,k){
				if(value.feedback=="done"){
					$scope.feedbacksubmitted=true;
				}
				else if(value.feedback=="pending"){
					$scope.feedbacksubmitted=false;
				}
			}) */
			if($scope.patientlist.length == 0){
				$rootScope.loader = false;
				$rootScope.patientid = '';
				$rootScope.patientName = '';
				$location.path('/patientfeedback');
				$(window).scrollTop(0);
			}
        },function myError(response) {
			$rootScope.loader = false;
			$rootScope.patientid = '';
			$rootScope.patientName = '';
			$location.path('/patientfeedback');
			$(window).scrollTop(0);
		});
    }

    $scope.modulelist = function() {
        
        $rootScope.patientid = $rootScope.activepatient.patent_id;
		$rootScope.mobileno = $rootScope.activepatient.mobile;
		$rootScope.email = $rootScope.activepatient.email;
		

    }
	 $scope.activepatinet = function(patient) {
        $rootScope.activepatient = patient;
		 $rootScope.patientid = $rootScope.activepatient.patent_id;
		$rootScope.mobileno = $rootScope.activepatient.mobile;
		$rootScope.email = $rootScope.activepatient.email;
        $location.path('/patientfeedback');
        $(window).scrollTop(0);
    }

    
    
    $scope.patientFeedbackOp = function() {
		    $rootScope.patientid = $rootScope.activepatient.patent_id;
			$rootScope.patientName = $rootScope.activepatient.name;
            $location.path('/patientfeedbackOp');
            $(window).scrollTop(0);
        }

    $scope.patieenthistory = function() {
        $location.path('/modulelisthistory');
        $(window).scrollTop(0);

    }

    $scope.handoverlist = function() {
        $location.path('/handoverlist');
    }

    $scope.patientinput = function() {
        $location.path('/modulelist');
    }
    $scope.patientfedback = function() {
            $location.path('/patientfeedback');
        }

    $scope.nursecare = function(val) {

        $rootScope.loader = true;
        setTimeout(function() {
            $rootScope.loader = false;
            $location.path('/nursecare');
            $scope.$apply();
        }, 3000);

    }
    $scope.output = function() {
        $rootScope.loader = true;
        setTimeout(function() {
            $rootScope.loader = false;
            $location.path('/output');
            $scope.$apply();
        }, 3000);

    }
    $scope.intake = function() {
        $rootScope.loader = true;
        setTimeout(function() {
            $rootScope.loader = false;
            $location.path('/intake');
            $scope.$apply();
        }, 3000);
    }
    $scope.vitalsigns = function() {
        $location.path('/vitalsigns');
    }
    $scope.nursenotes = function() {
        $rootScope.loader = true;
               setTimeout(function() {
                   $rootScope.loader = false;
                   $location.path('/nursenotes');
                   $scope.$apply();
               }, 3000);
    }



    $scope.goback = function() {
        //$location.path('/patientlist');
        if ($rootScope.intakePopup) {
	            $('#myModal').modal('hide');
	            $rootScope.intakePopup = false;
	      } else if ($rootScope.nursingCarePopup) {
	            $('#myModal1').modal('hide');
	            $rootScope.nursingCarePopup = false;
	      }
	      else if ($rootScope.nursingNotePopup) {
          	            $('#myModal2').modal('hide');
          	            $rootScope.nursingNotePopup = false;
          	      }
          else if ($rootScope.patientfeedbackPopup) {
                    	            $('#myModal3').modal('hide');
                    	            $rootScope.patientfeedbackPopup = false;
                    	      }
	      else {
	            $location.path('/patientlist');
	      }
	  }
	 


    $scope.backtomodulelist = function(){
          $location.path('/patientlist');
    }

    

    $scope.goward = function() {
        $location.path('/patientfeedback');
    }

    $scope.hidePrefs = function() {
        $rootScope.intakePopup = true;
    }
    $scope.hideNursingCare = function() {
        $rootScope.nursingCarePopup = true;
    }
    $scope.hideNursingNotes = function(){
            $rootScope.nursingNotePopup = true;

    }
    $scope.hidePatientFeedback = function(){
				
                $rootScope.patientfeedbackPopup = true;
        }

	// $scope.setupapplication = function(){
	// 	$rootScope.loader = true;
	// 	$http.get($rootScope.baseurl_main + '/ward.php', {timeout:20000}).then(function(responsedata) {
    //             //$rootScope.loader = false;
    //             //$scope.wardlist = responsedata.data;
	// 			localStorage.setItem("wardIP", JSON.stringify(responsedata.data));
	// 			$rootScope.loader = false;
	// 			//$scope.getcordinatorlist();
    //         },
    //         function myError(response) {
	// 			$rootScope.loader = false;
    //             //alert('Internal server error');
    //         }
    //     );
		
	// }
	// $scope.setupapplicationOP = function(){
	// 	$rootScope.loader = true;
	// 	$http.get($rootScope.baseurl_main + '/department.php', {timeout:20000}).then(function(responsedata) {
    //             //$rootScope.loader = false;
    //             //$scope.wardlist = responsedata.data;
	// 			localStorage.setItem("wardOP", JSON.stringify(responsedata.data));
	// 			$rootScope.loader = false;
	// 			//$scope.getcordinatorlist();
    //         },
    //         function myError(response) {
	// 			$rootScope.loader = false;
    //             //alert('Internal server error');
    //         }
    //     );
		
	// }
	$scope.getcordinatorlist = function(){
		$rootScope.loader = true;
		$http.get($rootScope.baseurl_main + '/cordinators.php', {timeout:20000}).then(function(responsed) {
						$rootScope.loader = false;
						
						localStorage.setItem("cordinator", JSON.stringify(responsed.data));
						//alert('Data successfully updated');
                
					},
					function myError(response) {
						$rootScope.loader = false;
						//alert('Internal server error');
					}
				);
	}
	$scope.setupapplication();
	$scope.setupapplicationOP();
    $scope.handoverReport = function() {
        var ref = cordova.InAppBrowser.open($rootScope.baseurl_main + '/report/handover.php?patient_id=' + $rootScope.patientid, '_blank', 'location=yes');
    }
    $scope.nursingReport = function() {
        var ref = cordova.InAppBrowser.open($rootScope.baseurl_main + '/report/twolevel_report.php?patient_id=' + $rootScope.patientid, '_blank', 'location=yes');
    }
    $scope.intakeReport = function() {
        var ref = cordova.InAppBrowser.open($rootScope.baseurl_main + '/viewintake.php?patient_id=' + $rootScope.patientid, '_blank', 'location=yes');
    }
    $scope.nursenotesReport = function() {
        var ref = cordova.InAppBrowser.open($rootScope.baseurl_main + '/report/nurse_note.php?patient_id=' + $rootScope.patientid, '_blank', 'location=yes');
    }
    $scope.vitalsignsReport = function() {
        var ref = cordova.InAppBrowser.open($rootScope.baseurl_main + '/report/vitals.php?patient_id=' + $rootScope.patientid, '_blank', 'location=yes');
    }
	
	$scope.shareviamessage = function(type){
		//alert(2);
		var message = 'Hi, Kindly use the below link to raise your concern or request during your stay.: '+$rootScope.setting_data.online_feedback;
		console.log(message);
		localStorage.setItem("online_feedback", message);
		localStorage.setItem("messagelink", $rootScope.setting_data.online_feedback);
		localStorage.setItem("type_message", type);
		$('#send_message_now').click();
		$('#send_message_now').click();
		
		
		
		var messagelink = $rootScope.setting_data.online_feedback;
		if(type == 1){
			alert(1);
			window.plugins.socialsharing.shareViaSMS(message, null, null, messagelink)
		}
		if(type == 2){
			alert(2);
			window.plugins.socialsharing.shareViaWhatsApp(message, null, null, messagelink)
		}
		if(type == 3){
			alert(3)
			window.plugins.socialsharing.shareViaEmail(message, null, null, messagelink)
		}
	}

    $scope.shareviamessage_ip = function(type){
		//alert(2);
		var message = 'Hi, Kindly use the below link to provide your valuable feedback on our Inpatient services.: '+$rootScope.setting_data.ip_feedback;
		console.log(message);
		localStorage.setItem("ip_feedback", message);
		localStorage.setItem("messagelink", $rootScope.setting_data.ip_feedback);
		localStorage.setItem("type_message", type);
		$('#send_message_now').click();
		$('#send_message_now').click();
		
		
		
		var messagelink = $rootScope.setting_data.ip_feedback;
		if(type == 1){
			alert(1);
			window.plugins.socialsharing.shareViaSMS(message, null, null, messagelink)
		}
		if(type == 2){
			alert(2);
			window.plugins.socialsharing.shareViaWhatsApp(message, null, null, messagelink)
		}
		if(type == 3){
			alert(3)
			window.plugins.socialsharing.shareViaEmail(message, null, null, messagelink)
		}
	}

    $scope.shareviamessage_op = function(type){
		//alert(2);
		var message = 'Hi, Kindly use the below link to provide your valuable feedback on our Outpatient services.: '+$rootScope.setting_data.op_feedback;
		console.log(message);
		localStorage.setItem("op_feedback", message);
		localStorage.setItem("messagelink", $rootScope.setting_data.op_feedback);
		localStorage.setItem("type_message", type);
		$('#send_message_now').click();
		$('#send_message_now').click();
		
		
		
		var messagelink = $rootScope.setting_data.op_feedback;
		if(type == 1){
			alert(1);
			window.plugins.socialsharing.shareViaSMS(message, null, null, messagelink)
		}
		if(type == 2){
			alert(2);
			window.plugins.socialsharing.shareViaWhatsApp(message, null, null, messagelink)
		}
		if(type == 3){
			alert(3)
			window.plugins.socialsharing.shareViaEmail(message, null, null, messagelink)
		}
	}


    $scope.openLink = function () {
        if ($rootScope.profilen && $rootScope.profilen.userid) {
            var userId = $rootScope.profilen.userid;
            var url = $rootScope.baseurl_login + "/?userid=" + userId;
            window.open(url, '_blank'); // Opens in a new tab
        } else {
            alert("User ID not found!");
        }
    };
    

})



