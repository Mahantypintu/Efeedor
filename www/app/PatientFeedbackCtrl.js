app.controller('PatientFeedbackCtrl', function($rootScope, $scope, $http, $location) {
	
	window.setTimeout(function() {

    }, 0);
	$scope.wardlist =  JSON.parse(localStorage.getItem('wardIP'));
	$scope.typel = 'english';
	 $rootScope.language = function(type){
		 $scope.typel = type;
		if(type =='english'){
			 $http.get('dist/english.json').then(function(responsedata) {
                
                $rootScope.lang = responsedata.data;
                
            });
		}
		if(type =='lang2'){
			 $http.get('dist/lang2.json').then(function(responsedata) {
                
                $rootScope.lang = responsedata.data;
                
			 });
		}
        if(type =='lang3'){
            $http.get('dist/lang3.json').then(function(responsedata) {
               
               $rootScope.lang = responsedata.data;
               
            });
       }
	}
	$rootScope.language('english');
	$scope.questionset = function(){
		
			 $http.get('dist/questionset.json').then(function(responsedata) {
                
                $rootScope.questioset = responsedata.data;
				console.log($scope.questioset);
                
            });
		
	}
	$scope.questionset();
    window.setTimeout(function() {
        $(window).scrollTop(0);
    }, 0);
    


    $scope.bed_no = [];
	$scope.setupapplication = function(){
		$http.get('dist/interim/interimset.json').then(function(responsedata) {
            	
				$scope.wardlist = responsedata.data;
				$scope.questioset = responsedata.data.question_set;
				
			},
            function myError(response) {
				$rootScope.loader = false;
               
            }
        );
		
	}
	$scope.change_ward = function(){
		console.log($scope.feedback.ward);
		console.log($scope.wardlist);
		var foundWard = $scope.wardlist.ward.find(function(ward) {
			return ward.title === $scope.feedback.ward;
		  });
		$scope.bed_no = foundWard.bedno;
	
	}



    var promptScore = 0;
    var serviceEffScore = 0;
    var promptServScore = 0;
    var nursingPromptScore = 0;
    var radiologyScore = 0;
    var communicationDischargeScore = 0;
    var docCommunicationScore = 0;
    var labScore = 0;
    var emergencyScore = 0;
	
    var ambulanceScore = 0;
    var ambulance1Score = 0;
    var internalScore = 0;
    var guestScore = 0;
    var admissionScore = 0;
    var dischargeScore = 0;
    var billingScore = 0;
    var ambienceScore = 0;
    var dieticianScore = 0;
    var foodQualScore = 0;
    var foodServScore = 0;
    var roomReadyScore = 0;
    var servPromptScore = 0;
    var cleanScore = 0;
    var dailyCleanScore = 0;
    var consultantScore = 0;
    var consultantScore = 0;
    var securityScore = 0;
    var recommend1Score = 0;
    var recommend2Score = 0;
    var overallScore = 0;
    $rootScope.overallScore = [];
    $scope.feedback = {};
	var d = new Date();
	$scope.feedback.datetime = d.getTime();
	if($rootScope.patientName !='' && $rootScope.patientName != 'undefined'){
		$scope.feedback.name = $rootScope.patientName;
		$scope.feedback.patientid = parseFloat($rootScope.patientid);
	}else{
		$scope.feedback.name = '';
		$scope.feedback.patientid = '';
	}
	
	$rootScope.headerPage = $rootScope.wardtitle;
    $rootScope.overallScore1 = 0;
    $rootScope.serviceEffScore1;
    $rootScope.promptScore1;
    $rootScope.promptServScore1;
    $rootScope.radiologyScore1;
    $rootScope.communicationDischargeScore1;
    $rootScope.labScore1;
    $scope.feedback.otherReason = false;
	
    $scope.selfValue = false;
    $scope.attendantValue = false;
	$scope.admissionReview = false;
	$scope.inRoomReview = false;
	$scope.nursingReview = false;
	$scope.dietaryReview = false;
	$scope.doctorReview = false;
	$scope.patientCareReview = false;
	$scope.diagnosticReview = false;
	$scope.billingReview = false;
	$scope.securityReview = false;
	$scope.recommendations1Review = false;
	$scope.recommendations2Review = false;
    $scope.reasonItems = ["Caring Attitude", "Compassion", "Professionalism", "Knowledge", "Promptness", "Helping Attitude", "Communication style", "Politeness"];



    $scope.a = ["Doctor", "Nurse", "Administration"];
    $scope.relationItems = ["Father", "Mother", "Son", "Daughter", "Wife", "Husband", "Uncle", "Aunt", "Others"];
    $scope.lang2items = ["ಆರೈಕೆಯ ವರ್ತನೆ", "ಸಹಾನುಭೂತಿ", "ವೃತ್ತಿಪರತೆ", "ಜ್ಞಾನ", "ಪ್ರಾಮಾಣಿಕತೆ", "ಸಹಾಯ ಮನೋಭಾವ", "ಸಂವಹನ ಶೈಲಿ ", "ಶಿಷ್ಟಾಚಾರ"];

    $scope.showHideAttendant = false;


    $scope.prompt_definite_grey = false;
    $scope.prompt_excellent_grey = false;
    $scope.prompt_neutral_grey = false;
    $scope.prompt_poor_grey = false;
    $scope.prompt_vpoor_grey = false;
    $scope.feedback.contactnumber = parseFloat($rootScope.mobileno);
    $scope.feedback.emailid = $rootScope.email;

    $scope.consultant_definite_grey = false;
    $scope.consultant_excellent_grey = false;
    $scope.consultant_neutral_grey = false;
    $scope.consultant_poor_grey = false;
    $scope.consultant_vpoor_grey = false;


    $scope.serviceEff_definite_grey = false;
    $scope.serviceEff_excellent_grey = false;
    $scope.serviceEff_neutral_grey = false;
    $scope.serviceEff_poor_grey = false;
    $scope.serviceEff_vpoor_grey = false;

    $scope.serviceEffNursing_definite_grey = false;
    $scope.serviceEffNursing_excellent_grey = false;
    $scope.serviceEffNursing_neutral_grey = false;
    $scope.serviceEffNursing_poor_grey = false;
    $scope.serviceEffNursing_vpoor_grey = false;

    $scope.promptServ_definite_grey = false;
    $scope.promptServ_excellent_grey = false;
    $scope.promptServ_neutral_grey = false;
    $scope.promptServ_poor_grey = false;
    $scope.promptServ_vpoor_grey = false;

    $scope.radiology_definite_grey = false;
    $scope.radiology_excellent_grey = false;
    $scope.radiology_neutral_grey = false;
    $scope.radiology_poor_grey = false;
    $scope.radiology_vpoor_grey = false;

    $scope.communicationDischarge_definite_grey = false;
    $scope.communicationDischarge_excellent_grey = false;
    $scope.communicationDischarge_neutral_grey = false;
    $scope.communicationDischarge_poor_grey = false;
    $scope.communicationDischarge_vpoor_grey = false;

    $scope.nursingPrompt_definite_grey = false;
    $scope.nursingPrompt_excellent_grey = false;
    $scope.nursingPrompt_neutral_grey = false;
    $scope.nursingPrompt_poor_grey = false;
    $scope.nursingPrompt_vpoor_grey = false;

    $scope.lab_definite_grey = false;
    $scope.lab_excellent_grey = false;
    $scope.lab_neutral_grey = false;
    $scope.lab_poor_grey = false;
    $scope.lab_vpoor_grey = false;

    $scope.dialysis_definite_grey = false;
    $scope.dialysis_excellent_grey = false;
    $scope.dialysis_neutral_grey = false;
    $scope.dialysis_poor_grey = false;
    $scope.dialysis_vpoor_grey = false;

    $scope.pharmacy_definite_grey = false;
    $scope.pharmacy_excellent_grey = false;
    $scope.pharmacy_neutral_grey = false;
    $scope.pharmacy_poor_grey = false;
    $scope.pharmacy_vpoor_grey = false;

    $scope.cardio_definite_grey = false;
    $scope.cardio_excellent_grey = false;
    $scope.cardio_neutral_grey = false;
    $scope.cardio_poor_grey = false;
    $scope.cardio_vpoor_grey = false;

    $scope.docCommunication_definite_grey = false;
    $scope.docCommunication_excellent_grey = false;
    $scope.docCommunication_neutral_grey = false;
    $scope.docCommunication_poor_grey = false;
    $scope.docCommunication_vpoor_grey = false;

    $scope.ambulance_definite_grey = false;
    $scope.ambulance_excellent_grey = false;
    $scope.ambulance_neutral_grey = false;
    $scope.ambulance_poor_grey = false;
    $scope.ambulance_vpoor_grey = false;

    $scope.ambulance1_definite_grey = false;
    $scope.ambulance1_excellent_grey = false;
    $scope.ambulance1_neutral_grey = false;
    $scope.ambulance1_poor_grey = false;
    $scope.ambulance1_vpoor_grey = false;

    $scope.internal_definite_grey = false;
    $scope.internal_excellent_grey = false;
    $scope.internal_neutral_grey = false;
    $scope.internal_poor_grey = false;
    $scope.internal_vpoor_grey = false;

    $scope.guest_definite_grey = false;
    $scope.guest_excellent_grey = false;
    $scope.guest_neutral_grey = false;
    $scope.guest_poor_grey = false;
    $scope.guest_vpoor_grey = false;

    $scope.admission_definite_grey = false;
    $scope.admission_excellent_grey = false;
    $scope.admission_neutral_grey = false;
    $scope.admission_poor_grey = false;
    $scope.admission_vpoor_grey = false;

    $scope.discharge_definite_grey = false;
    $scope.discharge_excellent_grey = false;
    $scope.discharge_neutral_grey = false;
    $scope.discharge_poor_grey = false;
    $scope.discharge_vpoor_grey = false;

    $scope.billing_definite_grey = false;
    $scope.billing_excellent_grey = false;
    $scope.billing_neutral_grey = false;
    $scope.billing_poor_grey = false;
    $scope.billing_vpoor_grey = false;

    $scope.ambience_definite_grey = false;
    $scope.ambience_excellent_grey = false;
    $scope.ambience_neutral_grey = false;
    $scope.ambience_poor_grey = false;
    $scope.ambience_vpoor_grey = false;

    $scope.dietician_definite_grey = false;
    $scope.dietician_excellent_grey = false;
    $scope.dietician_neutral_grey = false;
    $scope.dietician_poor_grey = false;
    $scope.dietician_vpoor_grey = false;

    $scope.foodQual_definite_grey = false;
    $scope.foodQual_excellent_grey = false;
    $scope.foodQual_neutral_grey = false;
    $scope.foodQual_poor_grey = false;
    $scope.foodQual_vpoor_grey = false;

    $scope.foodServ_definite_grey = false;
    $scope.foodServ_excellent_grey = false;
    $scope.foodServ_neutral_grey = false;
    $scope.foodServ_poor_grey = false;
    $scope.foodServ_vpoor_grey = false;

    $scope.roomReady_definite_grey = false;
    $scope.roomReady_excellent_grey = false;
    $scope.roomReady_neutral_grey = false;
    $scope.roomReady_poor_grey = false;
    $scope.roomReady_vpoor_grey = false;

    $scope.servPrompt_definite_grey = false;
    $scope.servPrompt_excellent_grey = false;
    $scope.servPrompt_neutral_grey = false;
    $scope.servPrompt_poor_grey = false;
    $scope.servPrompt_vpoor_grey = false;

    $scope.coordinator_definite_grey = false;
    $scope.coordinator_excellent_grey = false;
    $scope.coordinator_neutral_grey = false;
    $scope.coordinator_poor_grey = false;
    $scope.coordinator_vpoor_grey = false;

    // $scope.housekeepingPrompt_definite_grey = false;
    // $scope.housekeepingPrompt_excellent_grey = false;
    // $scope.housekeepingPrompt_neutral_grey = false;
    // $scope.housekeepingPrompt_poor_grey = false;
    // $scope.housekeepingPrompt_vpoor_grey = false;

    $scope.dailyCleaning_definite_grey = false;
    $scope.dailyCleaning_excellent_grey = false;
    $scope.dailyCleaning_neutral_grey = false;
    $scope.dailyCleaning_poor_grey = false;
    $scope.dailyCleaning_vpoor_grey = false;

    $scope.service_emergency_definite_grey = false;
    $scope.service_emergency_excellent_grey = false;
    $scope.service_emergency_neutral_grey = false;
    $scope.service_emergency_poor_grey = false;
    $scope.service_emergency_vpoor_grey = false;

    $scope.security_definite_grey = false;
    $scope.security_excellent_grey = false;
    $scope.security_neutral_grey = false;
    $scope.security_poor_grey = false;
    $scope.security_vpoor_grey = false;

    $scope.recommend1_definite_grey = false;
    $scope.recommend1_excellent_grey = false;
    $scope.recommend1_neutral_grey = false;
    $scope.recommend1_poor_grey = false;
    $scope.recommend1_vpoor_grey = false;

    $scope.recommend2_definite_grey = false;
    $scope.recommend2_excellent_grey = false;
    $scope.recommend2_neutral_grey = false;
    $scope.recommend2_poor_grey = false;
    $scope.recommend2_vpoor_grey = false;

    $scope.overall_definite_grey = false;
    $scope.overall_excellent_grey = false;
    $scope.overall_neutral_grey = false;
    $scope.overall_poor_grey = false;
    $scope.overall_vpoor_grey = false;

    $scope.feedback.relationDropDown = function() {
        $scope.chk1 = $scope.feedback.relationshipText;

        if ($scope.chk1 === "Others") {
            $scope.othersEdit = true;

        } else {
            $scope.othersEdit = false;

        }
    }

    $scope.serviceEff_definite = function() {
        window.nursingStaffScore = 5;
        $scope.feedback.nursingStaffScore = 5;
        if (!('nursingStaffScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['nursingStaffScore'] = 5;
        } else {
            $rootScope.overallScore['nursingStaffScore'] = 5;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.serviceEff_definite_grey = true;
        $scope.serviceEff_excellent_grey = false;
        $scope.serviceEff_neutral_grey = false;
        $scope.serviceEff_poor_grey = false;
        $scope.serviceEff_vpoor_grey = false;


    }

    $scope.not_serviceEff_definite = function() {
		
        window.nursingStaffScore = 0;
        $scope.feedback.nursingStaffScore = 0;
        if (!('nursingStaffScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['nursingStaffScore'] = 0;
        } else {
            $rootScope.overallScore['nursingStaffScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);
        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.serviceEff_definite_grey = false;
        $scope.serviceEff_excellent_grey = false;
        $scope.serviceEff_neutral_grey = false;
        $scope.serviceEff_poor_grey = false;
        $scope.serviceEff_vpoor_grey = false;
		if(($scope.feedback.nursingPromptScore == 1 || $scope.feedback.nursingPromptScore == 2) || ($scope.feedback.nursingStaffScore == 1 || $scope.feedback.nursingStaffScore == 2) || ($scope.feedback.serviceEffNursingScore == 1 || $scope.feedback.serviceEffNursingScore == 2) ){
			$scope.nursingReview = true;
		}else{
			$scope.nursingReview = false;
		}

    }

    $scope.not_serviceEff_excellent = function() {
		
        window.nursingStaffScore = 0;
        $scope.feedback.nursingStaffScore = 0;
        if (!('nursingStaffScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['nursingStaffScore'] = 0;
        } else {
            $rootScope.overallScore['nursingStaffScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 0) {
            $scope.feedback.overallSumScore = 0;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallSumScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.serviceEff_definite_grey = false;
        $scope.serviceEff_excellent_grey = false;
        $scope.serviceEff_neutral_grey = false;
        $scope.serviceEff_poor_grey = false;
        $scope.serviceEff_vpoor_grey = false;
		if(($scope.feedback.nursingPromptScore == 1 || $scope.feedback.nursingPromptScore == 2) || ($scope.feedback.nursingStaffScore == 1 || $scope.feedback.nursingStaffScore == 2) || ($scope.feedback.serviceEffNursingScore == 1 || $scope.feedback.serviceEffNursingScore == 2) ){
			$scope.nursingReview = true;
		}else{
			$scope.nursingReview = false;
		}
    }

    $scope.serviceEff_excellent = function() {
       
        window.nursingStaffScore = 4;
        $scope.feedback.nursingStaffScore = 4;
        if (!('nursingStaffScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['nursingStaffScore'] = 4;
        } else {
            $rootScope.overallScore['nursingStaffScore'] = 4;
        }


        $scope.overallSum($rootScope.overallScore);


        if (window.overallSumScore == 1) {
            $scope.feedback.overallSumScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.serviceEff_definite_grey = false;
        $scope.serviceEff_excellent_grey = true;
        $scope.serviceEff_neutral_grey = false;
        $scope.serviceEff_poor_grey = false;
        $scope.serviceEff_vpoor_grey = false;
		if(($scope.feedback.nursingPromptScore == 1 || $scope.feedback.nursingPromptScore == 2) || ($scope.feedback.nursingStaffScore == 1 || $scope.feedback.nursingStaffScore == 2) || ($scope.feedback.serviceEffNursingScore == 1 || $scope.feedback.serviceEffNursingScore == 2) ){
			$scope.nursingReview = true;
		}else{
			$scope.nursingReview = false;
		}
    }

    $scope.serviceEff_neutral = function() {
       
        window.nursingStaffScore = 3;
        $scope.feedback.nursingStaffScore = 3;
        if (!('nursingStaffScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['nursingStaffScore'] = 3;
        } else {
            $rootScope.overallScore['nursingStaffScore'] = 3;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.serviceEff_definite_grey = false;
        $scope.serviceEff_excellent_grey = false;
        $scope.serviceEff_neutral_grey = true;
        $scope.serviceEff_poor_grey = false;
        $scope.serviceEff_vpoor_grey = false;
		if(($scope.feedback.nursingPromptScore == 1 || $scope.feedback.nursingPromptScore == 2) || ($scope.feedback.nursingStaffScore == 1 || $scope.feedback.nursingStaffScore == 2) || ($scope.feedback.serviceEffNursingScore == 1 || $scope.feedback.serviceEffNursingScore == 2) ){
			$scope.nursingReview = true;
		}else{
			$scope.nursingReview = false;
		}
    }

    $scope.not_serviceEff_neutral = function() {
		
        window.nursingStaffScore = 0;
        $scope.feedback.nursingStaffScore = 0;
        if (!('nursingStaffScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['nursingStaffScore'] = 0;
        } else {
            $rootScope.overallScore['nursingStaffScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.serviceEff_definite_grey = false;
        $scope.serviceEff_excellent_grey = false;
        $scope.serviceEff_neutral_grey = false;
        $scope.serviceEff_poor_grey = false;
        $scope.serviceEff_vpoor_grey = false;
		if(($scope.feedback.nursingPromptScore == 1 || $scope.feedback.nursingPromptScore == 2) || ($scope.feedback.nursingStaffScore == 1 || $scope.feedback.nursingStaffScore == 2) || ($scope.feedback.serviceEffNursingScore == 1 || $scope.feedback.serviceEffNursingScore == 2) ){
			$scope.nursingReview = true;
		}else{
			$scope.nursingReview = false;
		}
    }

    $scope.serviceEff_poor = function() {
		
        window.nursingStaffScore = 2;
        $scope.feedback.nursingStaffScore = 2;
        if (!('nursingStaffScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['nursingStaffScore'] = 2;
        } else {
            $rootScope.overallScore['nursingStaffScore'] = 2;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.serviceEff_definite_grey = false;
        $scope.serviceEff_excellent_grey = false;
        $scope.serviceEff_neutral_grey = false;
        $scope.serviceEff_poor_grey = true;
        $scope.serviceEff_vpoor_grey = false;
		if(($scope.feedback.nursingPromptScore == 1 || $scope.feedback.nursingPromptScore == 2) || ($scope.feedback.nursingStaffScore == 1 || $scope.feedback.nursingStaffScore == 2) || ($scope.feedback.serviceEffNursingScore == 1 || $scope.feedback.serviceEffNursingScore == 2) ){
			$scope.nursingReview = true;
		}else{
			$scope.nursingReview = false;
		}
    }

    $scope.not_serviceEff_poor = function() {
		
        window.nursingStaffScore = 0;
        $scope.feedback.nursingStaffScore = 0;
        if (!('nursingStaffScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['nursingStaffScore'] = 0;
        } else {
            $rootScope.overallScore['nursingStaffScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.serviceEff_definite_grey = false;
        $scope.serviceEff_excellent_grey = false;
        $scope.serviceEff_neutral_grey = false;
        $scope.serviceEff_poor_grey = false;
        $scope.serviceEff_vpoor_grey = false;
		if(($scope.feedback.nursingPromptScore == 1 || $scope.feedback.nursingPromptScore == 2) || ($scope.feedback.nursingStaffScore == 1 || $scope.feedback.nursingStaffScore == 2) || ($scope.feedback.serviceEffNursingScore == 1 || $scope.feedback.serviceEffNursingScore == 2) ){
			$scope.nursingReview = true;
		}else{
			$scope.nursingReview = false;
		}
    }


    $scope.serviceEff_vpoor = function() {

        window.nursingStaffScore = 1;
        $scope.feedback.nursingStaffScore = 1;
        if (!('nursingStaffScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['nursingStaffScore'] = 1;
        } else {
            $rootScope.overallScore['nursingStaffScore'] = 1;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.serviceEff_definite_grey = false;
        $scope.serviceEff_excellent_grey = false;
        $scope.serviceEff_neutral_grey = false;
        $scope.serviceEff_poor_grey = false;
        $scope.serviceEff_vpoor_grey = true;
		if(($scope.feedback.nursingPromptScore == 1 || $scope.feedback.nursingPromptScore == 2) || ($scope.feedback.nursingStaffScore == 1 || $scope.feedback.nursingStaffScore == 2) || ($scope.feedback.serviceEffNursingScore == 1 || $scope.feedback.serviceEffNursingScore == 2) ){
			$scope.nursingReview = true;
		}else{
			$scope.nursingReview = false;
		}
    }

    $scope.not_serviceEff_vpoor = function() {
		
        window.nursingStaffScore = 0;
        $scope.feedback.nursingStaffScore = 0;
        if (!('nursingStaffScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['nursingStaffScore'] = 0;
        } else {
            $rootScope.overallScore['nursingStaffScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.serviceEff_definite_grey = false;
        $scope.serviceEff_excellent_grey = false;
        $scope.serviceEff_neutral_grey = false;
        $scope.serviceEff_poor_grey = false;
        $scope.serviceEff_vpoor_grey = false;
		if(($scope.feedback.nursingPromptScore == 1 || $scope.feedback.nursingPromptScore == 2) || ($scope.feedback.nursingStaffScore == 1 || $scope.feedback.nursingStaffScore == 2) || ($scope.feedback.serviceEffNursingScore == 1 || $scope.feedback.serviceEffNursingScore == 2) ){
			$scope.nursingReview = true;
		}else{
			$scope.nursingReview = false;
		}
    }

    $scope.serviceEffNursing_definite = function() {
		
        window.serviceEffNursingScore = 5;
        $scope.feedback.serviceEffNursingScore = 5;
        if (!('serviceEffNursingScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['serviceEffNursingScore'] = 5;
        } else {
            $rootScope.overallScore['serviceEffNursingScore'] = 5;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.serviceEffNursing_definite_grey = true;
        $scope.serviceEffNursing_excellent_grey = false;
        $scope.serviceEffNursing_neutral_grey = false;
        $scope.serviceEffNursing_poor_grey = false;
        $scope.serviceEffNursing_vpoor_grey = false;
		if(($scope.feedback.nursingPromptScore == 1 || $scope.feedback.nursingPromptScore == 2) || ($scope.feedback.nursingStaffScore == 1 || $scope.feedback.nursingStaffScore == 2) || ($scope.feedback.serviceEffNursingScore == 1 || $scope.feedback.serviceEffNursingScore == 2) ){
			$scope.nursingReview = true;
		}else{
			$scope.nursingReview = false;
		}
    }

    $scope.not_serviceEffNursing_definite = function() {
		
        window.serviceEffNursingScore = 0;
        $scope.feedback.serviceEffNursingScore = 0;
        if (!('serviceEffNursingScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['serviceEffNursingScore'] = 0;
        } else {
            $rootScope.overallScore['serviceEffNursingScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);
        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.serviceEffNursing_definite_grey = false;
        $scope.serviceEffNursing_excellent_grey = false;
        $scope.serviceEffNursing_neutral_grey = false;
        $scope.serviceEffNursing_poor_grey = false;
        $scope.serviceEffNursing_vpoor_grey = false;
		if(($scope.feedback.nursingPromptScore == 1 || $scope.feedback.nursingPromptScore == 2) || ($scope.feedback.nursingStaffScore == 1 || $scope.feedback.nursingStaffScore == 2) || ($scope.feedback.serviceEffNursingScore == 1 || $scope.feedback.serviceEffNursingScore == 2) ){
			$scope.nursingReview = true;
		}else{
			$scope.nursingReview = false;
		}
    }

    $scope.serviceEffNursing_excellent = function() {
		
        window.serviceEffNursingScore = 4;
        $scope.feedback.serviceEffNursingScore = 4;
        if (!('serviceEffNursingScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['serviceEffNursingScore'] = 4;
        } else {
            $rootScope.overallScore['serviceEffNursingScore'] = 4;
        }


        $scope.overallSum($rootScope.overallScore);


        if (window.overallSumScore == 1) {
            $scope.feedback.overallSumScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.serviceEffNursing_definite_grey = false;
        $scope.serviceEffNursing_excellent_grey = true;
        $scope.serviceEffNursing_neutral_grey = false;
        $scope.serviceEffNursing_poor_grey = false;
        $scope.serviceEffNursing_vpoor_grey = false;
		if(($scope.feedback.nursingPromptScore == 1 || $scope.feedback.nursingPromptScore == 2) || ($scope.feedback.nursingStaffScore == 1 || $scope.feedback.nursingStaffScore == 2) || ($scope.feedback.serviceEffNursingScore == 1 || $scope.feedback.serviceEffNursingScore == 2) ){
			$scope.nursingReview = true;
		}else{
			$scope.nursingReview = false;
		}
    }

    $scope.not_serviceEffNursing_excellent = function() {

        window.serviceEffNursingScore = 0;
        $scope.feedback.serviceEffNursingScore = 0;
        if (!('serviceEffNursingScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['serviceEffNursingScore'] = 0;
        } else {
            $rootScope.overallScore['serviceEffNursingScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 0) {
            $scope.feedback.overallSumScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallSumScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.serviceEffNursing_definite_grey = false;
        $scope.serviceEffNursing_excellent_grey = false;
        $scope.serviceEffNursing_neutral_grey = false;
        $scope.serviceEffNursing_poor_grey = false;
        $scope.serviceEffNursing_vpoor_grey = false;
		if(($scope.feedback.nursingPromptScore == 1 || $scope.feedback.nursingPromptScore == 2) || ($scope.feedback.nursingStaffScore == 1 || $scope.feedback.nursingStaffScore == 2) || ($scope.feedback.serviceEffNursingScore == 1 || $scope.feedback.serviceEffNursingScore == 2) ){
			$scope.nursingReview = true;
		}else{
			$scope.nursingReview = false;
		}
    }

    $scope.serviceEffNursing_neutral = function() {
		
        window.serviceEffNursingScore = 3;
        $scope.feedback.serviceEffNursingScore = 3;
        if (!('serviceEffNursingScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['serviceEffNursingScore'] = 3;
        } else {
            $rootScope.overallScore['serviceEffNursingScore'] = 3;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.serviceEffNursing_definite_grey = false;
        $scope.serviceEffNursing_excellent_grey = false;
        $scope.serviceEffNursing_neutral_grey = true;
        $scope.serviceEffNursing_poor_grey = false;
        $scope.serviceEffNursing_vpoor_grey = false;
		if(($scope.feedback.nursingPromptScore == 1 || $scope.feedback.nursingPromptScore == 2) || ($scope.feedback.nursingStaffScore == 1 || $scope.feedback.nursingStaffScore == 2) || ($scope.feedback.serviceEffNursingScore == 1 || $scope.feedback.serviceEffNursingScore == 2) ){
			$scope.nursingReview = true;
		}else{
			$scope.nursingReview = false;
		}
    }

    $scope.not_serviceEffNursing_neutral = function() {

        window.serviceEffNursingScore = 0;
        $scope.feedback.serviceEffNursingScore = 0;
        if (!('serviceEffNursingScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['serviceEffNursingScore'] = 0;
        } else {
            $rootScope.overallScore['serviceEffNursingScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);
        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.serviceEffNursing_definite_grey = false;
        $scope.serviceEffNursing_excellent_grey = false;
        $scope.serviceEffNursing_neutral_grey = false;
        $scope.serviceEffNursing_poor_grey = false;
        $scope.serviceEffNursing_vpoor_grey = false;
		if(($scope.feedback.nursingPromptScore == 1 || $scope.feedback.nursingPromptScore == 2) || ($scope.feedback.nursingStaffScore == 1 || $scope.feedback.nursingStaffScore == 2) || ($scope.feedback.serviceEffNursingScore == 1 || $scope.feedback.serviceEffNursingScore == 2) ){
			$scope.nursingReview = true;
		}else{
			$scope.nursingReview = false;
		}
    }

    $scope.serviceEffNursing_poor = function() {
		
        window.serviceEffNursingScore = 2;
        $scope.feedback.serviceEffNursingScore = 2;
        if (!('serviceEffNursingScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['serviceEffNursingScore'] = 2;
        } else {
            $rootScope.overallScore['serviceEffNursingScore'] = 2;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.serviceEffNursing_definite_grey = false;
        $scope.serviceEffNursing_excellent_grey = false;
        $scope.serviceEffNursing_neutral_grey = false;
        $scope.serviceEffNursing_poor_grey = true;
        $scope.serviceEffNursing_vpoor_grey = false;
		if(($scope.feedback.nursingPromptScore == 1 || $scope.feedback.nursingPromptScore == 2) || ($scope.feedback.nursingStaffScore == 1 || $scope.feedback.nursingStaffScore == 2) || ($scope.feedback.serviceEffNursingScore == 1 || $scope.feedback.serviceEffNursingScore == 2) ){
			$scope.nursingReview = true;
		}else{
			$scope.nursingReview = false;
		}
    }

    $scope.not_serviceEffNursing_poor = function() {
		
        window.serviceEffNursingScore = 0;
        $scope.feedback.serviceEffNursingScore = 0;
        if (!('serviceEffNursingScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['serviceEffNursingScore'] = 0;
        } else {
            $rootScope.overallScore['serviceEffNursingScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);
        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.serviceEffNursing_definite_grey = false;
        $scope.serviceEffNursing_excellent_grey = false;
        $scope.serviceEffNursing_neutral_grey = false;
        $scope.serviceEffNursing_poor_grey = false;
        $scope.serviceEffNursing_vpoor_grey = false;
		if(($scope.feedback.nursingPromptScore == 1 || $scope.feedback.nursingPromptScore == 2) || ($scope.feedback.nursingStaffScore == 1 || $scope.feedback.nursingStaffScore == 2) || ($scope.feedback.serviceEffNursingScore == 1 || $scope.feedback.serviceEffNursingScore == 2) ){
			$scope.nursingReview = true;
		}else{
			$scope.nursingReview = false;
		}
    }	

    $scope.serviceEffNursing_vpoor = function() {
		
        window.serviceEffNursingScore = 1;
        $scope.feedback.serviceEffNursingScore = 1;
        if (!('serviceEffNursingScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['serviceEffNursingScore'] = 1;
        } else {
            $rootScope.overallScore['serviceEffNursingScore'] = 1;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.serviceEffNursing_definite_grey = false;
        $scope.serviceEffNursing_excellent_grey = false;
        $scope.serviceEffNursing_neutral_grey = false;
        $scope.serviceEffNursing_poor_grey = false;
        $scope.serviceEffNursing_vpoor_grey = true;
		if(($scope.feedback.nursingPromptScore == 1 || $scope.feedback.nursingPromptScore == 2) || ($scope.feedback.nursingStaffScore == 1 || $scope.feedback.nursingStaffScore == 2) || ($scope.feedback.serviceEffNursingScore == 1 || $scope.feedback.serviceEffNursingScore == 2) ){
			$scope.nursingReview = true;
		}else{
			$scope.nursingReview = false;
		}
    }

    $scope.not_serviceEffNursing_vpoor = function() {
		
        window.serviceEffNursingScore = 0;
        $scope.feedback.serviceEffNursingScore = 0;
        if (!('serviceEffNursingScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['serviceEffNursingScore'] = 0;
        } else {
            $rootScope.overallScore['serviceEffNursingScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);
        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.serviceEffNursing_definite_grey = false;
        $scope.serviceEffNursing_excellent_grey = false;
        $scope.serviceEffNursing_neutral_grey = false;
        $scope.serviceEffNursing_poor_grey = false;
        $scope.serviceEffNursing_vpoor_grey = false;
		if(($scope.feedback.nursingPromptScore == 1 || $scope.feedback.nursingPromptScore == 2) || ($scope.feedback.nursingStaffScore == 1 || $scope.feedback.nursingStaffScore == 2) || ($scope.feedback.serviceEffNursingScore == 1 || $scope.feedback.serviceEffNursingScore == 2) ){
			$scope.nursingReview = true;
		}else{
			$scope.nursingReview = false;
		}
    }



    $scope.housekeepingPrompt_definite = function() {
        window.housekeepingPromptScore = 5;
        $scope.feedback.housekeepingPromptScore = 5;
        if (!('housekeepingPromptScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['housekeepingPromptScore'] = 5;
        } else {
            $rootScope.overallScore['housekeepingPromptScore'] = 5;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.housekeepingPrompt_definite_grey = true;
        $scope.housekeepingPrompt_excellent_grey = false;
        $scope.housekeepingPrompt_neutral_grey = false;
        $scope.housekeepingPrompt_poor_grey = false;
        $scope.housekeepingPrompt_vpoor_grey = false;

    }

    $scope.not_housekeepingPrompt_definite = function() {
        window.housekeepingPromptScore = 0;
        $scope.feedback.housekeepingPromptScore = 0;
        if (!('housekeepingPromptScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['housekeepingPromptScore'] = 0;
        } else {
            $rootScope.overallScore['housekeepingPromptScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);
        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.housekeepingPrompt_definite_grey = false;
        $scope.housekeepingPrompt_excellent_grey = false;
        $scope.housekeepingPrompt_neutral_grey = false;
        $scope.housekeepingPrompt_poor_grey = false;
        $scope.housekeepingPrompt_vpoor_grey = false;

    }

    $scope.housekeepingPrompt_excellent = function() {

        window.housekeepingPromptScore = 4;
        $scope.feedback.housekeepingPromptScore = 4;
        if (!('housekeepingPromptScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['housekeepingPromptScore'] = 4;
        } else {
            $rootScope.overallScore['housekeepingPromptScore'] = 4;
        }


        $scope.overallSum($rootScope.overallScore);


        if (window.overallSumScore == 1) {
            $scope.feedback.overallSumScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.housekeepingPrompt_definite_grey = false;
        $scope.housekeepingPrompt_excellent_grey = true;
        $scope.housekeepingPrompt_neutral_grey = false;
        $scope.housekeepingPrompt_poor_grey = false;
        $scope.housekeepingPrompt_vpoor_grey = false;

    }

    $scope.not_housekeepingPrompt_excellent = function() {

        window.housekeepingPromptScore = 0;
        $scope.feedback.housekeepingPromptScore = 0;
        if (!('housekeepingPromptScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['housekeepingPromptScore'] = 0;
        } else {
            $rootScope.overallScore['housekeepingPromptScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 0) {
            $scope.feedback.overallSumScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallSumScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.housekeepingPrompt_definite_grey = false;
        $scope.housekeepingPrompt_excellent_grey = false;
        $scope.housekeepingPrompt_neutral_grey = false;
        $scope.housekeepingPrompt_poor_grey = false;
        $scope.housekeepingPrompt_vpoor_grey = false;

    }

    $scope.housekeepingPrompt_neutral = function() {

        window.housekeepingPromptScore = 3;
        $scope.feedback.housekeepingPromptScore = 3;
        if (!('housekeepingPromptScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['housekeepingPromptScore'] = 3;
        } else {
            $rootScope.overallScore['housekeepingPromptScore'] = 3;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.housekeepingPrompt_definite_grey = false;
        $scope.housekeepingPrompt_excellent_grey = false;
        $scope.housekeepingPrompt_neutral_grey = true;
        $scope.housekeepingPrompt_poor_grey = false;
        $scope.housekeepingPrompt_vpoor_grey = false;

    }

    $scope.not_housekeepingPrompt_neutral = function() {

        window.housekeepingPromptScore = 0;
        $scope.feedback.housekeepingPromptScore = 0;
        if (!('housekeepingPromptScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['housekeepingPromptScore'] = 0;
        } else {
            $rootScope.overallScore['housekeepingPromptScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);
        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.housekeepingPrompt_definite_grey = false;
        $scope.housekeepingPrompt_excellent_grey = false;
        $scope.housekeepingPrompt_neutral_grey = false;
        $scope.housekeepingPrompt_poor_grey = false;
        $scope.housekeepingPrompt_vpoor_grey = false;

    }

    $scope.housekeepingPrompt_poor = function() {
        window.housekeepingPromptScore = 2;
        $scope.feedback.housekeepingPromptScore = 2;
        if (!('housekeepingPromptScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['housekeepingPromptScore'] = 2;
        } else {
            $rootScope.overallScore['housekeepingPromptScore'] = 2;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.housekeepingPrompt_definite_grey = false;
        $scope.housekeepingPrompt_excellent_grey = false;
        $scope.housekeepingPrompt_neutral_grey = false;
        $scope.housekeepingPrompt_poor_grey = true;
        $scope.housekeepingPrompt_vpoor_grey = false;

    }

    $scope.not_housekeepingPrompt_poor = function() {
        window.housekeepingPromptScore = 0;
        $scope.feedback.housekeepingPromptScore = 0;
        if (!('housekeepingPromptScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['housekeepingPromptScore'] = 0;
        } else {
            $rootScope.overallScore['housekeepingPromptScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);
        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.housekeepingPrompt_definite_grey = false;
        $scope.housekeepingPrompt_excellent_grey = false;
        $scope.housekeepingPrompt_neutral_grey = false;
        $scope.housekeepingPrompt_poor_grey = false;
        $scope.housekeepingPrompt_vpoor_grey = false;

    }

    $scope.housekeepingPrompt_vpoor = function() {

        window.housekeepingPromptScore = 1;
        $scope.feedback.housekeepingPromptScore = 1;
        if (!('housekeepingPromptScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['housekeepingPromptScore'] = 1;
        } else {
            $rootScope.overallScore['housekeepingPromptScore'] = 1;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.housekeepingPrompt_definite_grey = false;
        $scope.housekeepingPrompt_excellent_grey = false;
        $scope.housekeepingPrompt_neutral_grey = false;
        $scope.housekeepingPrompt_poor_grey = false;
        $scope.housekeepingPrompt_vpoor_grey = true;

    }

    $scope.not_housekeepingPrompt_vpoor = function() {

        window.housekeepingPromptScore = 0;
        $scope.feedback.housekeepingPromptScore = 0;
        if (!('housekeepingPromptScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['housekeepingPromptScore'] = 0;
        } else {
            $rootScope.overallScore['housekeepingPromptScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);
        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.housekeepingPrompt_definite_grey = false;
        $scope.housekeepingPrompt_excellent_grey = false;
        $scope.housekeepingPrompt_neutral_grey = false;
        $scope.housekeepingPrompt_poor_grey = false;
        $scope.housekeepingPrompt_vpoor_grey = false;

    }



    $scope.docCommunication_definite = function() {
		$scope.doctorReview = false;
        window.docCommunicationScore = 5;
        $scope.feedback.docCommunicationScore = 5;
        if (!('docCommunicationScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['docCommunicationScore'] = 5;
        } else {
            $rootScope.overallScore['docCommunicationScore'] = 5;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.docCommunication_definite_grey = true;
        $scope.docCommunication_excellent_grey = false;
        $scope.docCommunication_neutral_grey = false;
        $scope.docCommunication_poor_grey = false;
        $scope.docCommunication_vpoor_grey = false;

    }

    $scope.not_docCommunication_definite = function() {
		$scope.doctorReview = false;
        window.docCommunicationScore = 0;
        $scope.feedback.docCommunicationScore = 0;
        if (!('docCommunicationScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['docCommunicationScore'] = 0;
        } else {
            $rootScope.overallScore['docCommunicationScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);
        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.docCommunication_definite_grey = false;
        $scope.docCommunication_excellent_grey = false;
        $scope.docCommunication_neutral_grey = false;
        $scope.docCommunication_poor_grey = false;
        $scope.docCommunication_vpoor_grey = false;

    }

    $scope.docCommunication_excellent = function() {
		$scope.doctorReview = false;
        window.docCommunicationScore = 4;
        $scope.feedback.docCommunicationScore = 4;
        if (!('docCommunicationScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['docCommunicationScore'] = 4;
        } else {
            $rootScope.overallScore['docCommunicationScore'] = 4;
        }


        $scope.overallSum($rootScope.overallScore);


        if (window.overallSumScore == 1) {
            $scope.feedback.overallSumScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.docCommunication_definite_grey = false;
        $scope.docCommunication_excellent_grey = true;
        $scope.docCommunication_neutral_grey = false;
        $scope.docCommunication_poor_grey = false;
        $scope.docCommunication_vpoor_grey = false;

    }

    $scope.not_docCommunication_excellent = function() {
		$scope.doctorReview = false;
        window.docCommunicationScore = 0;
        $scope.feedback.docCommunicationScore = 0;
        if (!('docCommunicationScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['docCommunicationScore'] = 0;
        } else {
            $rootScope.overallScore['docCommunicationScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 0) {
            $scope.feedback.overallSumScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallSumScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.docCommunication_definite_grey = false;
        $scope.docCommunication_excellent_grey = false;
        $scope.docCommunication_neutral_grey = false;
        $scope.docCommunication_poor_grey = false;
        $scope.docCommunication_vpoor_grey = false;

    }

    $scope.docCommunication_neutral = function() {
		$scope.doctorReview = false;
        window.docCommunicationScore = 3;
        $scope.feedback.docCommunicationScore = 3;
        if (!('docCommunicationScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['docCommunicationScore'] = 3;
        } else {
            $rootScope.overallScore['docCommunicationScore'] = 3;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.docCommunication_definite_grey = false;
        $scope.docCommunication_excellent_grey = false;
        $scope.docCommunication_neutral_grey = true;
        $scope.docCommunication_poor_grey = false;
        $scope.docCommunication_vpoor_grey = false;

    }

    $scope.not_docCommunication_neutral = function() {
		$scope.doctorReview = false;
        window.docCommunicationScore = 0;
        $scope.feedback.docCommunicationScore = 0;
        if (!('docCommunicationScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['docCommunicationScore'] = 0;
        } else {
            $rootScope.overallScore['docCommunicationScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);
        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.docCommunication_definite_grey = false;
        $scope.docCommunication_excellent_grey = false;
        $scope.docCommunication_neutral_grey = false;
        $scope.docCommunication_poor_grey = false;
        $scope.docCommunication_vpoor_grey = false;

    }

    $scope.docCommunication_poor = function() {
		$scope.doctorReview = true;
        window.docCommunicationScore = 2;
        $scope.feedback.docCommunicationScore = 2;
        if (!('docCommunicationScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['docCommunicationScore'] = 2;
        } else {
            $rootScope.overallScore['docCommunicationScore'] = 2;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.docCommunication_definite_grey = false;
        $scope.docCommunication_excellent_grey = false;
        $scope.docCommunication_neutral_grey = false;
        $scope.docCommunication_poor_grey = true;
        $scope.docCommunication_vpoor_grey = false;

    }

    $scope.not_docCommunication_poor = function() {
		$scope.doctorReview = false;
        window.docCommunicationScore = 0;
        $scope.feedback.docCommunicationScore = 0;
        if (!('docCommunicationScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['docCommunicationScore'] = 0;
        } else {
            $rootScope.overallScore['docCommunicationScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);
        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.docCommunication_definite_grey = false;
        $scope.docCommunication_excellent_grey = false;
        $scope.docCommunication_neutral_grey = false;
        $scope.docCommunication_poor_grey = false;
        $scope.docCommunication_vpoor_grey = false;

    }

    $scope.docCommunication_vpoor = function() {
		$scope.doctorReview = true;
        window.docCommunicationScore = 1;
        $scope.feedback.docCommunicationScore = 1;
        if (!('docCommunicationScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['docCommunicationScore'] = 1;
        } else {
            $rootScope.overallScore['docCommunicationScore'] = 1;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.docCommunication_definite_grey = false;
        $scope.docCommunication_excellent_grey = false;
        $scope.docCommunication_neutral_grey = false;
        $scope.docCommunication_poor_grey = false;
        $scope.docCommunication_vpoor_grey = true;

    }

    $scope.not_docCommunication_vpoor = function() {

        window.docCommunicationScore = 0;
        $scope.feedback.docCommunicationScore = 0;
        if (!('docCommunicationScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['docCommunicationScore'] = 0;
        } else {
            $rootScope.overallScore['docCommunicationScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);
        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.docCommunication_definite_grey = false;
        $scope.docCommunication_excellent_grey = false;
        $scope.docCommunication_neutral_grey = false;
        $scope.docCommunication_poor_grey = false;
        $scope.docCommunication_vpoor_grey = false;

    }



    $scope.nursingPrompt_definite = function() {
		
		
        window.nursingPromptScore = 5;
        $scope.feedback.nursingPromptScore = 5;
        if (!('nursingPromptScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['nursingPromptScore'] = 5;
        } else {
            $rootScope.overallScore['nursingPromptScore'] = 5;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.nursingPrompt_definite_grey = true;
        $scope.nursingPrompt_excellent_grey = false;
        $scope.nursingPrompt_neutral_grey = false;
        $scope.nursingPrompt_poor_grey = false;
        $scope.nursingPrompt_vpoor_grey = false;
		if(($scope.feedback.nursingPromptScore == 1 || $scope.feedback.nursingPromptScore == 2) || ($scope.feedback.nursingStaffScore == 1 || $scope.feedback.nursingStaffScore == 2) || ($scope.feedback.serviceEffNursingScore == 1 || $scope.feedback.serviceEffNursingScore == 2) ){
			$scope.nursingReview = true;
		}else{
			$scope.nursingReview = false;
		}
    }

    $scope.not_nursingPrompt_definite = function() {
		
        window.nursingPromptScore = 0;
        $scope.feedback.nursingPromptScore = 0;
        if (!('nursingPromptScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['nursingPromptScore'] = 0;
        } else {
            $rootScope.overallScore['nursingPromptScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);
        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.nursingPrompt_definite_grey = false;
        $scope.nursingPrompt_excellent_grey = false;
        $scope.nursingPrompt_neutral_grey = false;
        $scope.nursingPrompt_poor_grey = false;
        $scope.nursingPrompt_vpoor_grey = false;
		if(($scope.feedback.nursingPromptScore == 1 || $scope.feedback.nursingPromptScore == 2) || ($scope.feedback.nursingStaffScore == 1 || $scope.feedback.nursingStaffScore == 2) || ($scope.feedback.serviceEffNursingScore == 1 || $scope.feedback.serviceEffNursingScore == 2) ){
			$scope.nursingReview = true;
		}else{
			$scope.nursingReview = false;
		}
    }

    $scope.nursingPrompt_excellent = function() {
		
        window.nursingPromptScore = 4;
        $scope.feedback.nursingPromptScore = 4;
        if (!('nursingPromptScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['nursingPromptScore'] = 4;
        } else {
            $rootScope.overallScore['nursingPromptScore'] = 4;
        }


        $scope.overallSum($rootScope.overallScore);


        if (window.overallSumScore == 1) {
            $scope.feedback.overallSumScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.nursingPrompt_definite_grey = false;
        $scope.nursingPrompt_excellent_grey = true;
        $scope.nursingPrompt_neutral_grey = false;
        $scope.nursingPrompt_poor_grey = false;
        $scope.nursingPrompt_vpoor_grey = false;
		if(($scope.feedback.nursingPromptScore == 1 || $scope.feedback.nursingPromptScore == 2) || ($scope.feedback.nursingStaffScore == 1 || $scope.feedback.nursingStaffScore == 2) || ($scope.feedback.serviceEffNursingScore == 1 || $scope.feedback.serviceEffNursingScore == 2) ){
			$scope.nursingReview = true;
		}else{
			$scope.nursingReview = false;
		}
    }

    $scope.not_nursingPrompt_excellent = function() {
		
        window.nursingPromptScore = 0;
        $scope.feedback.nursingPromptScore = 0;
        if (!('nursingPromptScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['nursingPromptScore'] = 0;
        } else {
            $rootScope.overallScore['nursingPromptScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 0) {
            $scope.feedback.overallSumScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallSumScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.nursingPrompt_definite_grey = false;
        $scope.nursingPrompt_excellent_grey = false;
        $scope.nursingPrompt_neutral_grey = false;
        $scope.nursingPrompt_poor_grey = false;
        $scope.nursingPrompt_vpoor_grey = false;
		if(($scope.feedback.nursingPromptScore == 1 || $scope.feedback.nursingPromptScore == 2) || ($scope.feedback.nursingStaffScore == 1 || $scope.feedback.nursingStaffScore == 2) || ($scope.feedback.serviceEffNursingScore == 1 || $scope.feedback.serviceEffNursingScore == 2) ){
			$scope.nursingReview = true;
		}else{
			$scope.nursingReview = false;
		}
    }

    $scope.nursingPrompt_neutral = function() {

        window.nursingPromptScore = 3;
        $scope.feedback.nursingPromptScore = 3;
        if (!('nursingPromptScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['nursingPromptScore'] = 3;
        } else {
            $rootScope.overallScore['nursingPromptScore'] = 3;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.nursingPrompt_definite_grey = false;
        $scope.nursingPrompt_excellent_grey = false;
        $scope.nursingPrompt_neutral_grey = true;
        $scope.nursingPrompt_poor_grey = false;
        $scope.nursingPrompt_vpoor_grey = false;
		if(($scope.feedback.nursingPromptScore == 1 || $scope.feedback.nursingPromptScore == 2) || ($scope.feedback.nursingStaffScore == 1 || $scope.feedback.nursingStaffScore == 2) || ($scope.feedback.serviceEffNursingScore == 1 || $scope.feedback.serviceEffNursingScore == 2) ){
			$scope.nursingReview = true;
		}else{
			$scope.nursingReview = false;
		}
    }

    $scope.not_nursingPrompt_neutral = function() {
		
        window.nursingPromptScore = 0;
        $scope.feedback.nursingPromptScore = 0;
        if (!('nursingPromptScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['nursingPromptScore'] = 0;
        } else {
            $rootScope.overallScore['nursingPromptScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);
        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.nursingPrompt_definite_grey = false;
        $scope.nursingPrompt_excellent_grey = false;
        $scope.nursingPrompt_neutral_grey = false;
        $scope.nursingPrompt_poor_grey = false;
        $scope.nursingPrompt_vpoor_grey = false;
		if(($scope.feedback.nursingPromptScore == 1 || $scope.feedback.nursingPromptScore == 2) || ($scope.feedback.nursingStaffScore == 1 || $scope.feedback.nursingStaffScore == 2) || ($scope.feedback.serviceEffNursingScore == 1 || $scope.feedback.serviceEffNursingScore == 2) ){
			$scope.nursingReview = true;
		}else{
			$scope.nursingReview = false;
		}
    }

    $scope.nursingPrompt_poor = function() {
		
        window.nursingPromptScore = 2;
        $scope.feedback.nursingPromptScore = 2;
        if (!('nursingPromptScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['nursingPromptScore'] = 2;
        } else {
            $rootScope.overallScore['nursingPromptScore'] = 2;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.nursingPrompt_definite_grey = false;
        $scope.nursingPrompt_excellent_grey = false;
        $scope.nursingPrompt_neutral_grey = false;
        $scope.nursingPrompt_poor_grey = true;
        $scope.nursingPrompt_vpoor_grey = false;
		if(($scope.feedback.nursingPromptScore == 1 || $scope.feedback.nursingPromptScore == 2) || ($scope.feedback.nursingStaffScore == 1 || $scope.feedback.nursingStaffScore == 2) || ($scope.feedback.serviceEffNursingScore == 1 || $scope.feedback.serviceEffNursingScore == 2) ){
			$scope.nursingReview = true;
		}else{
			$scope.nursingReview = false;
		}
    }

    $scope.not_nursingPrompt_poor = function() {
		
        window.nursingPromptScore = 0;
        $scope.feedback.nursingPromptScore = 0;
        if (!('nursingPromptScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['nursingPromptScore'] = 0;
        } else {
            $rootScope.overallScore['nursingPromptScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);
        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.nursingPrompt_definite_grey = false;
        $scope.nursingPrompt_excellent_grey = false;
        $scope.nursingPrompt_neutral_grey = false;
        $scope.nursingPrompt_poor_grey = false;
        $scope.nursingPrompt_vpoor_grey = false;
		if(($scope.feedback.nursingPromptScore == 1 || $scope.feedback.nursingPromptScore == 2) || ($scope.feedback.nursingStaffScore == 1 || $scope.feedback.nursingStaffScore == 2) || ($scope.feedback.serviceEffNursingScore == 1 || $scope.feedback.serviceEffNursingScore == 2) ){
			$scope.nursingReview = true;
		}else{
			$scope.nursingReview = false;
		}
    }

    $scope.nursingPrompt_vpoor = function() {
		
        window.nursingPromptScore = 1;
        $scope.feedback.nursingPromptScore = 1;
        if (!('nursingPromptScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['nursingPromptScore'] = 1;
        } else {
            $rootScope.overallScore['nursingPromptScore'] = 1;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.nursingPrompt_definite_grey = false;
        $scope.nursingPrompt_excellent_grey = false;
        $scope.nursingPrompt_neutral_grey = false;
        $scope.nursingPrompt_poor_grey = false;
        $scope.nursingPrompt_vpoor_grey = true;
		if(($scope.feedback.nursingPromptScore == 1 || $scope.feedback.nursingPromptScore == 2) || ($scope.feedback.nursingStaffScore == 1 || $scope.feedback.nursingStaffScore == 2) || ($scope.feedback.serviceEffNursingScore == 1 || $scope.feedback.serviceEffNursingScore == 2) ){
			$scope.nursingReview = true;
		}else{
			$scope.nursingReview = false;
		}
    }

    $scope.not_nursingPrompt_vpoor = function() {
		
        window.nursingPromptScore = 0;
        $scope.feedback.nursingPromptScore = 0;
        if (!('nursingPromptScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['nursingPromptScore'] = 0;
        } else {
            $rootScope.overallScore['nursingPromptScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);
        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.nursingPrompt_definite_grey = false;
        $scope.nursingPrompt_excellent_grey = false;
        $scope.nursingPrompt_neutral_grey = false;
        $scope.nursingPrompt_poor_grey = false;
        $scope.nursingPrompt_vpoor_grey = false;
		if(($scope.feedback.nursingPromptScore == 1 || $scope.feedback.nursingPromptScore == 2) || ($scope.feedback.nursingStaffScore == 1 || $scope.feedback.nursingStaffScore == 2) || ($scope.feedback.serviceEffNursingScore == 1 || $scope.feedback.serviceEffNursingScore == 2) ){
			$scope.nursingReview = true;
		}else{
			$scope.nursingReview = false;
		}
    }

    $scope.promptServ_definite = function() {
        window.promptServScore = 5;
        $scope.feedback.promptServScore = 5;
        if (!('promptServScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['promptServScore'] = 5;
        } else {
            $rootScope.overallScore['promptServScore'] = 5;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.promptServ_definite_grey = true;
        $scope.promptServ_excellent_grey = false;
        $scope.promptServ_neutral_grey = false;
        $scope.promptServ_poor_grey = false;
        $scope.promptServ_vpoor_grey = false;

    }

    $scope.not_promptServ_definite = function() {
        window.promptServScore = 0;
        $scope.feedback.promptServScore = 0;
        if (!('promptServScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['promptServScore'] = 0;
        } else {
            $rootScope.overallScore['promptServScore'] = 0;
        }

        $scope.overallSum($rootScope.overallScore);
        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.promptServ_definite_grey = false;
        $scope.promptServ_excellent_grey = false;
        $scope.promptServ_neutral_grey = false;
        $scope.promptServ_poor_grey = false;
        $scope.promptServ_vpoor_grey = false;

    }

    $scope.promptServ_excellent = function() {
        window.promptServScore = 4;
        $scope.feedback.promptServScore = 4;
        if (!('promptServScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['promptServScore'] = 4;
        } else {
            $rootScope.overallScore['promptServScore'] = 4;
        }


        $scope.overallSum($rootScope.overallScore);


        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.promptServ_definite_grey = false;
        $scope.promptServ_excellent_grey = true;
        $scope.promptServ_neutral_grey = false;
        $scope.promptServ_poor_grey = false;
        $scope.promptServ_vpoor_grey = false;

    }

    $scope.not_promptServ_excellent = function() {
        window.promptServScore = 0;
        $scope.feedback.promptServScore = 0;
        if (!('promptServScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['promptServScore'] = 0;
        } else {
            $rootScope.overallScore['promptServScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.promptServ_definite_grey = false;
        $scope.promptServ_excellent_grey = false;
        $scope.promptServ_neutral_grey = false;
        $scope.promptServ_poor_grey = false;
        $scope.promptServ_vpoor_grey = false;

    }

    $scope.promptServ_neutral = function() {
        window.promptServScore = 3;
        $scope.feedback.promptServScore = 3;
        if (!('promptServScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['promptServScore'] = 3;
        } else {
            $rootScope.overallScore['promptServScore'] = 3;
        }


        $scope.overallSum($rootScope.overallScore);


        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.promptServ_definite_grey = false;
        $scope.promptServ_excellent_grey = false;
        $scope.promptServ_neutral_grey = true;
        $scope.promptServ_poor_grey = false;
        $scope.promptServ_vpoor_grey = false;

    }

    $scope.not_promptServ_neutral = function() {
        window.promptServScore = 0;
        $scope.feedback.promptServScore = 0;
        if (!('promptServScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['promptServScore'] = 0;
        } else {
            $rootScope.overallScore['promptServScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.promptServ_definite_grey = false;
        $scope.promptServ_excellent_grey = false;
        $scope.promptServ_neutral_grey = false;
        $scope.promptServ_poor_grey = false;
        $scope.promptServ_vpoor_grey = false;

    }

    $scope.promptServ_poor = function() {
        window.promptServScore = 2;
        $scope.feedback.promptServScore = 2;
        if (!('promptServScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['promptServScore'] = 2;
        } else {
            $rootScope.overallScore['promptServScore'] = 2;
        }


        $scope.overallSum($rootScope.overallScore);


        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_1;
        }



        $scope.overallSum($rootScope.overallScore);;
        $scope.promptServ_excellent_grey = false;
        $scope.promptServ_neutral_grey = false;
        $scope.promptServ_poor_grey = true;
        $scope.promptServ_vpoor_grey = false;

    }

    $scope.not_promptServ_poor = function() {
        window.promptServScore = 0;
        $scope.feedback.promptServScore = 0;
        if (!('promptServScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['promptServScore'] = 0;
        } else {
            $rootScope.overallScore['promptServScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_1;
        }



        $scope.overallSum($rootScope.overallScore);;
        $scope.promptServ_excellent_grey = false;
        $scope.promptServ_neutral_grey = false;
        $scope.promptServ_poor_grey = false;
        $scope.promptServ_vpoor_grey = false;

    }

    $scope.promptServ_vpoor = function() {
        window.promptServScore = 1;
        $scope.feedback.promptServScore = 1;
        if (!('promptServScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['promptServScore'] = 1;
        } else {
            $rootScope.overallScore['promptServScore'] = 1;
        }


        $scope.overallSum($rootScope.overallScore);


        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.promptServ_definite_grey = false;
        $scope.promptServ_excellent_grey = false;
        $scope.promptServ_neutral_grey = false;
        $scope.promptServ_poor_grey = false;
        $scope.promptServ_vpoor_grey = true;

    }

    $scope.not_promptServ_vpoor = function() {
        window.promptServScore = 0;
        $scope.feedback.promptServScore = 0;
        if (!('promptServScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['promptServScore'] = 0;
        } else {
            $rootScope.overallScore['promptServScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.promptServ_definite_grey = false;
        $scope.promptServ_excellent_grey = false;
        $scope.promptServ_neutral_grey = false;
        $scope.promptServ_poor_grey = false;
        $scope.promptServ_vpoor_grey = false;

    }

    $scope.radiology_definite = function() {


        window.radiologyScore = 5;
        $scope.feedback.radiologyScore = 5;
        if (!('radiologyScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['radiologyScore'] = 5;
        } else {
            $rootScope.overallScore['radiologyScore'] = 5;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.radiology_definite_grey = true;
        $scope.radiology_excellent_grey = false;
        $scope.radiology_neutral_grey = false;
        $scope.radiology_poor_grey = false;
        $scope.radiology_vpoor_grey = false;

    }

    $scope.not_radiology_definite = function() {

        window.radiologyScore = 0;
        $scope.feedback.radiologyScore = 0;
        if (!('radiologyScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['radiologyScore'] = 0;
        } else {
            $rootScope.overallScore['radiologyScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.radiology_definite_grey = false;
        $scope.radiology_excellent_grey = false;
        $scope.radiology_neutral_grey = false;
        $scope.radiology_poor_grey = false;
        $scope.radiology_vpoor_grey = false;

    }

    $scope.radiology_excellent = function() {

        window.radiologyScore = 4;
        $scope.feedback.radiologyScore = 4;
        if (!('radiologyScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['radiologyScore'] = 4;
        } else {
            $rootScope.overallScore['radiologyScore'] = 4;
        }


        $scope.overallSum($rootScope.overallScore);


        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.radiology_definite_grey = false;
        $scope.radiology_excellent_grey = true;
        $scope.radiology_neutral_grey = false;
        $scope.radiology_poor_grey = false;
        $scope.radiology_vpoor_grey = false;

    }

    $scope.not_radiology_excellent = function() {

        window.radiologyScore = 0;
        $scope.feedback.radiologyScore = 0;
        if (!('radiologyScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['radiologyScore'] = 0;
        } else {
            $rootScope.overallScore['radiologyScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.radiology_definite_grey = false;
        $scope.radiology_excellent_grey = false;
        $scope.radiology_neutral_grey = false;
        $scope.radiology_poor_grey = false;
        $scope.radiology_vpoor_grey = false;

    }

    $scope.radiology_neutral = function() {

        window.radiologyScore = 3;
        $scope.feedback.radiologyScore = 3;
        if (!('radiologyScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['radiologyScore'] = 3;
        } else {
            $rootScope.overallScore['radiologyScore'] = 3;
        }


        $scope.overallSum($rootScope.overallScore);


        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.radiology_definite_grey = false;
        $scope.radiology_excellent_grey = false;
        $scope.radiology_neutral_grey = true;
        $scope.radiology_poor_grey = false;
        $scope.radiology_vpoor_grey = false;

    }

    $scope.not_radiology_neutral = function() {

        window.radiologyScore = 0;
        $scope.feedback.radiologyScore = 0;
        if (!('radiologyScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['radiologyScore'] = 0;
        } else {
            $rootScope.overallScore['radiologyScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.radiology_definite_grey = false;
        $scope.radiology_excellent_grey = false;
        $scope.radiology_neutral_grey = false;
        $scope.radiology_poor_grey = false;
        $scope.radiology_vpoor_grey = false;

    }

    $scope.radiology_poor = function() {
		$scope.diagnosticReview = true;
        window.radiologyScore = 2;
        $scope.feedback.radiologyScore = 2;
        if (!('radiologyScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['radiologyScore'] = 2;
        } else {
            $rootScope.overallScore['radiologyScore'] = 2;
        }


        $scope.overallSum($rootScope.overallScore);


        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.radiology_definite_grey = false;
        $scope.radiology_excellent_grey = false;
        $scope.radiology_neutral_grey = false;
        $scope.radiology_poor_grey = true;
        $scope.radiology_vpoor_grey = false;

    }

    $scope.not_radiology_poor = function() {

        window.radiologyScore = 0;
        $scope.feedback.radiologyScore = 0;
        if (!('radiologyScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['radiologyScore'] = 0;
        } else {
            $rootScope.overallScore['radiologyScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.radiology_definite_grey = false;
        $scope.radiology_excellent_grey = false;
        $scope.radiology_neutral_grey = false;
        $scope.radiology_poor_grey = false;
        $scope.radiology_vpoor_grey = false;

    }

    $scope.radiology_vpoor = function() {
		$scope.diagnosticReview = true;
        window.radiologyScore = 1;
        $scope.feedback.radiologyScore = 1;
        if (!('radiologyScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['radiologyScore'] = 1;
        } else {
            $rootScope.overallScore['radiologyScore'] = 1;
        }


        $scope.overallSum($rootScope.overallScore);


        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.radiology_definite_grey = false;
        $scope.radiology_excellent_grey = false;
        $scope.radiology_neutral_grey = false;
        $scope.radiology_poor_grey = false;
        $scope.radiology_vpoor_grey = true;

    }

    $scope.not_radiology_vpoor = function() {

        window.radiologyScore = 0;
        $scope.feedback.radiologyScore = 0;
        if (!('radiologyScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['radiologyScore'] = 0;
        } else {
            $rootScope.overallScore['radiologyScore'] = 0;
        }

        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.radiology_definite_grey = false;
        $scope.radiology_excellent_grey = false;
        $scope.radiology_neutral_grey = false;
        $scope.radiology_poor_grey = false;
        $scope.radiology_vpoor_grey = false;

    }

    $scope.communicationDischarge_definite = function() {

        window.communicationDischargeScore = 5;
        $scope.feedback.communicationDischargeScore = 5;
        if (!('communicationDischargeScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['communicationDischargeScore'] = 5;
        } else {
            $rootScope.overallScore['communicationDischargeScore'] = 5;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.communicationDischarge_definite_grey = true;
        $scope.communicationDischarge_excellent_grey = false;
        $scope.communicationDischarge_neutral_grey = false;
        $scope.communicationDischarge_poor_grey = false;
        $scope.communicationDischarge_vpoor_grey = false;

    }

    $scope.not_communicationDischarge_definite = function() {

        window.communicationDischargeScore = 0;
        $scope.feedback.communicationDischargeScore = 0;
        if (!('communicationDischargeScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['communicationDischargeScore'] = 0;
        } else {
            $rootScope.overallScore['communicationDischargeScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);
        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.communicationDischarge_definite_grey = false;
        $scope.communicationDischarge_excellent_grey = false;
        $scope.communicationDischarge_neutral_grey = false;
        $scope.communicationDischarge_poor_grey = false;
        $scope.communicationDischarge_vpoor_grey = false;

    }

    $scope.communicationDischarge_excellent = function() {

        window.communicationDischargeScore = 4;
        $scope.feedback.communicationDischargeScore = 4;
        if (!('communicationDischargeScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['communicationDischargeScore'] = 4;
        } else {
            $rootScope.overallScore['communicationDischargeScore'] = 4;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }


        $scope.communicationDischarge_definite_grey = false;
        $scope.communicationDischarge_excellent_grey = true;
        $scope.communicationDischarge_neutral_grey = false;
        $scope.communicationDischarge_poor_grey = false;
        $scope.communicationDischarge_vpoor_grey = false;

    }

    $scope.not_communicationDischarge_excellent = function() {

        window.communicationDischargeScore = 0;
        $scope.feedback.communicationDischargeScore = 0;
        if (!('communicationDischargeScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['communicationDischargeScore'] = 0;
        } else {
            $rootScope.overallScore['communicationDischargeScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);
        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }


        $scope.communicationDischarge_definite_grey = false;
        $scope.communicationDischarge_excellent_grey = false;
        $scope.communicationDischarge_neutral_grey = false;
        $scope.communicationDischarge_poor_grey = false;
        $scope.communicationDischarge_vpoor_grey = false;

    }

    $scope.communicationDischarge_neutral = function() {

        window.communicationDischargeScore = 3;
        $scope.feedback.communicationDischargeScore = 3;
        if (!('communicationDischargeScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['communicationDischargeScore'] = 3;
        } else {
            $rootScope.overallScore['communicationDischargeScore'] = 3;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.communicationDischarge_definite_grey = false;
        $scope.communicationDischarge_excellent_grey = false;
        $scope.communicationDischarge_neutral_grey = true;
        $scope.communicationDischarge_poor_grey = false;
        $scope.communicationDischarge_vpoor_grey = false;

    }

    $scope.not_communicationDischarge_neutral = function() {

        window.communicationDischargeScore = 0;
        $scope.feedback.communicationDischargeScore = 0;
        if (!('communicationDischargeScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['communicationDischargeScore'] = 0;
        } else {
            $rootScope.overallScore['communicationDischargeScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);
        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.communicationDischarge_definite_grey = false;
        $scope.communicationDischarge_excellent_grey = false;
        $scope.communicationDischarge_neutral_grey = false;
        $scope.communicationDischarge_poor_grey = false;
        $scope.communicationDischarge_vpoor_grey = false;

    }

    $scope.communicationDischarge_poor = function() {
		$scope.patientCareReview = true;
        window.communicationDischargeScore = 2;
        $scope.feedback.communicationDischargeScore = 2;
        if (!('communicationDischargeScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['communicationDischargeScore'] = 2;
        } else {
            $rootScope.overallScore['communicationDischargeScore'] = 2;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.communicationDischarge_definite_grey = false;
        $scope.communicationDischarge_excellent_grey = false;
        $scope.communicationDischarge_neutral_grey = false;
        $scope.communicationDischarge_poor_grey = true;
        $scope.communicationDischarge_vpoor_grey = false;

    }

    $scope.not_communicationDischarge_poor = function() {

        window.communicationDischargeScore = 0;
        $scope.feedback.communicationDischargeScore = 0;
        if (!('communicationDischargeScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['communicationDischargeScore'] = 0;
        } else {
            $rootScope.overallScore['communicationDischargeScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);
        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.communicationDischarge_definite_grey = false;
        $scope.communicationDischarge_excellent_grey = false;
        $scope.communicationDischarge_neutral_grey = false;
        $scope.communicationDischarge_poor_grey = false;
        $scope.communicationDischarge_vpoor_grey = false;

    }

    $scope.communicationDischarge_vpoor = function() {
		$scope.patientCareReview = true;
        window.communicationDischargeScore = 1;
        $scope.feedback.communicationDischargeScore = 1;
        if (!('communicationDischargeScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['communicationDischargeScore'] = 1;
        } else {
            $rootScope.overallScore['communicationDischargeScore'] = 1;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.communicationDischarge_definite_grey = false;
        $scope.communicationDischarge_excellent_grey = false;
        $scope.communicationDischarge_neutral_grey = false;
        $scope.communicationDischarge_poor_grey = false;
        $scope.communicationDischarge_vpoor_grey = true;

    }

    $scope.not_communicationDischarge_vpoor = function() {
		$scope.patientCareReview = true;
        window.communicationDischargeScore = 0;
        $scope.feedback.communicationDischargeScore = 0;
        if (!('communicationDischargeScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['communicationDischargeScore'] = 0;
        } else {
            $rootScope.overallScore['communicationDischargeScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);
        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false; 
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.communicationDischarge_definite_grey = false;
        $scope.communicationDischarge_excellent_grey = false;
        $scope.communicationDischarge_neutral_grey = false;
        $scope.communicationDischarge_poor_grey = false;
        $scope.communicationDischarge_vpoor_grey = false;

    }

    $scope.lab_definite = function() {
		$scope.dietaryReview = false;
        window.labScore = 5;
        $scope.feedback.labScore = 5;
        if (!('labScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['labScore'] = 5;
        } else {
            $rootScope.overallScore['labScore'] = 5;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.lab_definite_grey = true;
        $scope.lab_excellent_grey = false;
        $scope.lab_neutral_grey = false;
        $scope.lab_poor_grey = false;
        $scope.lab_vpoor_grey = false;

    }

    $scope.not_lab_definite = function() {
		$scope.dietaryReview = false;
        window.labScore = 0;
        $scope.feedback.labScore = 0;
        if (!('labScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['labScore'] = 0;
        } else {
            $rootScope.overallScore['labScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);
        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.lab_definite_grey = false;
        $scope.lab_excellent_grey = false;
        $scope.lab_neutral_grey = false;
        $scope.lab_poor_grey = false;
        $scope.lab_vpoor_grey = false;

    }

    $scope.lab_excellent = function() {
		$scope.dietaryReview = false;
        window.labScore = 4;
        $scope.feedback.labScore = 4;
        if (!('labScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['labScore'] = 4;
        } else {
            $rootScope.overallScore['labScore'] = 4;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.lab_definite_grey = false;
        $scope.lab_excellent_grey = true;
        $scope.lab_neutral_grey = false;
        $scope.lab_poor_grey = false;
        $scope.lab_vpoor_grey = false;

    }

    $scope.not_lab_excellent = function() {
		$scope.dietaryReview = false;
        window.labScore = 0;
        $scope.feedback.labScore = 0;
        if (!('labScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['labScore'] = 0;
        } else {
            $rootScope.overallScore['labScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        }
        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.lab_definite_grey = false;
        $scope.lab_excellent_grey = false;
        $scope.lab_neutral_grey = false;
        $scope.lab_poor_grey = false;
        $scope.lab_vpoor_grey = false;

    }

    $scope.lab_neutral = function() {
		$scope.dietaryReview = false;
        window.labScore = 3;
        $scope.feedback.labScore = 3;
        if (!('labScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['labScore'] = 3;
        } else {
            $rootScope.overallScore['labScore'] = 3;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.lab_definite_grey = false;
        $scope.lab_excellent_grey = false;
        $scope.lab_neutral_grey = true;
        $scope.lab_poor_grey = false;
        $scope.lab_vpoor_grey = false;

    }

    $scope.not_lab_neutral = function() {
		$scope.dietaryReview = false;
        window.labScore = 0;
        $scope.feedback.labScore = 0;
        if (!('labScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['labScore'] = 0;
        } else {
            $rootScope.overallScore['labScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);
        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.lab_definite_grey = false;
        $scope.lab_excellent_grey = false;
        $scope.lab_neutral_grey = false;
        $scope.lab_poor_grey = false;
        $scope.lab_vpoor_grey = false;

    }

    $scope.lab_poor = function() {
		$scope.dietaryReview = true;
        window.labScore = 2;
        $scope.feedback.labScore = 2;
        if (!('labScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['labScore'] = 2;
        } else {
            $rootScope.overallScore['labScore'] = 2;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }


        $scope.lab_definite_grey = false;
        $scope.lab_excellent_grey = false;
        $scope.lab_neutral_grey = false;
        $scope.lab_poor_grey = true;
        $scope.lab_vpoor_grey = false;

    }

    $scope.not_lab_poor = function() {
		$scope.dietaryReview = false;
        window.labScore = 0;
        $scope.feedback.labScore = 0;
        if (!('labScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['labScore'] = 0;
        } else {
            $rootScope.overallScore['labScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);
        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }


        $scope.lab_definite_grey = false;
        $scope.lab_excellent_grey = false;
        $scope.lab_neutral_grey = false;
        $scope.lab_poor_grey = false;
        $scope.lab_vpoor_grey = false;

    }

    $scope.lab_vpoor = function() {
		$scope.dietaryReview = true;
        window.labScore = 1;
        $scope.feedback.labScore = 1;
        if (!('labScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['labScore'] = 1;
        } else {
            $rootScope.overallScore['labScore'] = 1;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.lab_definite_grey = false;
        $scope.lab_excellent_grey = false;
        $scope.lab_neutral_grey = false;
        $scope.lab_poor_grey = false;
        $scope.lab_vpoor_grey = true;

    }

    $scope.not_lab_vpoor = function() {
		$scope.dietaryReview = true;
        window.labScore = 0;
        $scope.feedback.labScore = 0;
        if (!('labScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['labScore'] = 0;
        } else {
            $rootScope.overallScore['labScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);
        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.lab_definite_grey = false;
        $scope.lab_excellent_grey = false;
        $scope.lab_neutral_grey = false;
        $scope.lab_poor_grey = false;
        $scope.lab_vpoor_grey = false;

    }

    $scope.dialysis_definite = function() {
        window.dialysisScore = 5;
        $scope.feedback.dialysisScore = 5;
        if (!('dialysisScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['dialysisScore'] = 5;
        } else {
            $rootScope.overallScore['dialysisScore'] = 5;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.dialysis_definite_grey = true;
        $scope.dialysis_excellent_grey = false;
        $scope.dialysis_neutral_grey = false;
        $scope.dialysis_poor_grey = false;
        $scope.dialysis_vpoor_grey = false;

    }

    $scope.not_dialysis_definite = function() {
        window.dialysisScore = 0;
        $scope.feedback.dialysisScore = 0;
        if (!('dialysisScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['dialysisScore'] = 0;
        } else {
            $rootScope.overallScore['dialysisScore'] = 0;
        }

        $scope.overallSum($rootScope.overallScore);
        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.dialysis_definite_grey = false;
        $scope.dialysis_excellent_grey = false;
        $scope.dialysis_neutral_grey = false;
        $scope.dialysis_poor_grey = false;
        $scope.dialysis_vpoor_grey = false;

    }

    $scope.dialysis_excellent = function() {
        window.dialysisScore = 4;
        $scope.feedback.dialysisScore = 4;
        if (!('dialysisScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['dialysisScore'] = 4;
        } else {
            $rootScope.overallScore['dialysisScore'] = 4;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.dialysis_definite_grey = false;
        $scope.dialysis_excellent_grey = true;
        $scope.dialysis_neutral_grey = false;
        $scope.dialysis_poor_grey = false;
        $scope.dialysis_vpoor_grey = false;

    }

    $scope.not_dialysis_excellent = function() {
        window.dialysisScore = 0;
        $scope.feedback.dialysisScore = 0;
        if (!('dialysisScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['dialysisScore'] = 0;
        } else {
            $rootScope.overallScore['dialysisScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);
        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.dialysis_definite_grey = false;
        $scope.dialysis_excellent_grey = false;
        $scope.dialysis_neutral_grey = false;
        $scope.dialysis_poor_grey = false;
        $scope.dialysis_vpoor_grey = false;

    }

    $scope.dialysis_neutral = function() {
        window.dialysisScore = 3;
        $scope.feedback.dialysisScore = 3;
        if (!('dialysisScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['dialysisScore'] = 3;
        } else {
            $rootScope.overallScore['dialysisScore'] = 3;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.dialysis_definite_grey = false;
        $scope.dialysis_excellent_grey = false;
        $scope.dialysis_neutral_grey = true;
        $scope.dialysis_poor_grey = false;
        $scope.dialysis_vpoor_grey = false;

    }

    $scope.not_dialysis_neutral = function() {
        window.dialysisScore = 0;
        $scope.feedback.dialysisScore = 0;
        if (!('dialysisScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['dialysisScore'] = 0;
        } else {
            $rootScope.overallScore['dialysisScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);
        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.dialysis_definite_grey = false;
        $scope.dialysis_excellent_grey = false;
        $scope.dialysis_neutral_grey = false;
        $scope.dialysis_poor_grey = false;
        $scope.dialysis_vpoor_grey = false;

    }

    $scope.dialysis_poor = function() {
        window.dialysisScore = 2;
        $scope.feedback.dialysisScore = 2;
        if (!('dialysisScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['dialysisScore'] = 2;
        } else {
            $rootScope.overallScore['dialysisScore'] = 2;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.dialysis_definite_grey = false;
        $scope.dialysis_excellent_grey = false;
        $scope.dialysis_neutral_grey = false;
        $scope.dialysis_poor_grey = true;
        $scope.dialysis_vpoor_grey = false;

    }
    $scope.not_dialysis_poor = function() {
        window.dialysisScore = 0;
        $scope.feedback.dialysisScore = 0;
        if (!('dialysisScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['dialysisScore'] = 0;
        } else {
            $rootScope.overallScore['dialysisScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);
        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.dialysis_definite_grey = false;
        $scope.dialysis_excellent_grey = false;
        $scope.dialysis_neutral_grey = false;
        $scope.dialysis_poor_grey = false;
        $scope.dialysis_vpoor_grey = false;

    }

    $scope.dialysis_vpoor = function() {
        window.dialysisScore = 1;
        $scope.feedback.dialysisScore = 1;
        if (!('dialysisScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['dialysisScore'] = 1;
        } else {
            $rootScope.overallScore['dialysisScore'] = 1;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.dialysis_definite_grey = false;
        $scope.dialysis_excellent_grey = false;
        $scope.dialysis_neutral_grey = false;
        $scope.dialysis_poor_grey = false;
        $scope.dialysis_vpoor_grey = true;

    }
    $scope.not_dialysis_vpoor = function() {
        window.dialysisScore = 0;
        $scope.feedback.dialysisScore = 0;
        if (!('dialysisScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['dialysisScore'] = 0;
        } else {
            $rootScope.overallScore['dialysisScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);
        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.dialysis_definite_grey = false;
        $scope.dialysis_excellent_grey = false;
        $scope.dialysis_neutral_grey = false;
        $scope.dialysis_poor_grey = false;
        $scope.dialysis_vpoor_grey = false;

    }


    $scope.pharmacy_definite = function() {
        window.pharmacyScore = 5;
        $scope.feedback.pharmacyScore = 5;
        if (!('pharmacyScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['pharmacyScore'] = 5;
        } else {
            $rootScope.overallScore['pharmacyScore'] = 5;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.pharmacy_definite_grey = true;
        $scope.pharmacy_excellent_grey = false;
        $scope.pharmacy_neutral_grey = false;
        $scope.pharmacy_poor_grey = false;
        $scope.pharmacy_vpoor_grey = false;

    }
    $scope.not_pharmacy_definite = function() {
        window.pharmacyScore = 0;
        $scope.feedback.pharmacyScore = 0;
        if (!('pharmacyScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['pharmacyScore'] = 0;
        } else {
            $rootScope.overallScore['pharmacyScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);
        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.pharmacy_definite_grey = false;
        $scope.pharmacy_excellent_grey = false;
        $scope.pharmacy_neutral_grey = false;
        $scope.pharmacy_poor_grey = false;
        $scope.pharmacy_vpoor_grey = false;

    }

    $scope.pharmacy_excellent = function() {
        window.pharmacyScore = 4;
        $scope.feedback.pharmacyScore = 4;
        if (!('pharmacyScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['pharmacyScore'] = 4;
        } else {
            $rootScope.overallScore['pharmacyScore'] = 4;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.pharmacy_definite_grey = false;
        $scope.pharmacy_excellent_grey = true;
        $scope.pharmacy_neutral_grey = false;
        $scope.pharmacy_poor_grey = false;
        $scope.pharmacy_vpoor_grey = false;

    }
    $scope.not_pharmacy_excellent = function() {
        window.pharmacyScore = 0;
        $scope.feedback.pharmacyScore = 0;
        if (!('pharmacyScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['pharmacyScore'] = 0;
        } else {
            $rootScope.overallScore['pharmacyScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);
        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.pharmacy_definite_grey = false;
        $scope.pharmacy_excellent_grey = false;
        $scope.pharmacy_neutral_grey = false;
        $scope.pharmacy_poor_grey = false;
        $scope.pharmacy_vpoor_grey = false;

    }

    $scope.pharmacy_neutral = function() {
        window.pharmacyScore = 3;
        $scope.feedback.pharmacyScore = 3;
        if (!('pharmacyScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['pharmacyScore'] = 3;
        } else {
            $rootScope.overallScore['pharmacyScore'] = 3;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.pharmacy_definite_grey = false;
        $scope.pharmacy_excellent_grey = false;
        $scope.pharmacy_neutral_grey = true;
        $scope.pharmacy_poor_grey = false;
        $scope.pharmacy_vpoor_grey = false;

    }
    $scope.not_pharmacy_neutral = function() {
        window.pharmacyScore = 0;
        $scope.feedback.pharmacyScore = 0;
        if (!('pharmacyScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['pharmacyScore'] = 0;
        } else {
            $rootScope.overallScore['pharmacyScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);
        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.pharmacy_definite_grey = false;
        $scope.pharmacy_excellent_grey = false;
        $scope.pharmacy_neutral_grey = false;
        $scope.pharmacy_poor_grey = false;
        $scope.pharmacy_vpoor_grey = false;

    }

    $scope.pharmacy_poor = function() {
        window.pharmacyScore = 2;
        $scope.feedback.pharmacyScore = 2;
        if (!('pharmacyScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['pharmacyScore'] = 2;
        } else {
            $rootScope.overallScore['pharmacyScore'] = 2;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.pharmacy_definite_grey = false;
        $scope.pharmacy_excellent_grey = false;
        $scope.pharmacy_neutral_grey = false;
        $scope.pharmacy_poor_grey = true;
        $scope.pharmacy_vpoor_grey = false;

    }
    $scope.not_pharmacy_poor = function() {
        window.pharmacyScore = 0;
        $scope.feedback.pharmacyScore = 0;
        if (!('pharmacyScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['pharmacyScore'] = 0;
        } else {
            $rootScope.overallScore['pharmacyScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);
        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.pharmacy_definite_grey = false;
        $scope.pharmacy_excellent_grey = false;
        $scope.pharmacy_neutral_grey = false;
        $scope.pharmacy_poor_grey = false;
        $scope.pharmacy_vpoor_grey = false;

    }

    $scope.pharmacy_vpoor = function() {
        window.pharmacyScore = 1;
        $scope.feedback.pharmacyScore = 1;
        if (!('pharmacyScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['pharmacyScore'] = 1;
        } else {
            $rootScope.overallScore['pharmacyScore'] = 1;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.pharmacy_definite_grey = false;
        $scope.pharmacy_excellent_grey = false;
        $scope.pharmacy_neutral_grey = false;
        $scope.pharmacy_poor_grey = false;
        $scope.pharmacy_vpoor_grey = true;

    }
    $scope.not_pharmacy_vpoor = function() {
        window.pharmacyScore = 0;
        $scope.feedback.pharmacyScore = 0;
        if (!('pharmacyScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['pharmacyScore'] = 0;
        } else {
            $rootScope.overallScore['pharmacyScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);
        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.pharmacy_definite_grey = false;
        $scope.pharmacy_excellent_grey = false;
        $scope.pharmacy_neutral_grey = false;
        $scope.pharmacy_poor_grey = false;
        $scope.pharmacy_vpoor_grey = false;

    }



    $scope.cardio_definite = function() {
        window.cardioScore = 5;
        $scope.feedback.cardioScore = 5;
        if (!('cardioScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['cardioScore'] = 5;
        } else {
            $rootScope.overallScore['cardioScore'] = 5;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.cardio_definite_grey = true;
        $scope.cardio_excellent_grey = false;
        $scope.cardio_neutral_grey = false;
        $scope.cardio_poor_grey = false;
        $scope.cardio_vpoor_grey = false;

    }

    $scope.not_cardio_definite = function() {
        window.cardioScore = 0;
        $scope.feedback.cardioScore = 0;
        if (!('cardioScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['cardioScore'] = 0;
        } else {
            $rootScope.overallScore['cardioScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);
        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.cardio_definite_grey = false;
        $scope.cardio_excellent_grey = false;
        $scope.cardio_neutral_grey = false;
        $scope.cardio_poor_grey = false;
        $scope.cardio_vpoor_grey = false;

    }

    $scope.cardio_excellent = function() {
        window.cardioScore = 4;
        $scope.feedback.cardioScore = 4;
        if (!('cardioScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['cardioScore'] = 4;
        } else {
            $rootScope.overallScore['cardioScore'] = 4;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.cardio_definite_grey = false;
        $scope.cardio_excellent_grey = true;
        $scope.cardio_neutral_grey = false;
        $scope.cardio_poor_grey = false;
        $scope.cardio_vpoor_grey = false;

    }
    $scope.not_cardio_excellent = function() {
        window.cardioScore = 0;
        $scope.feedback.cardioScore = 0;
        if (!('cardioScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['cardioScore'] = 0;
        } else {
            $rootScope.overallScore['cardioScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);
        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.cardio_definite_grey = false;
        $scope.cardio_excellent_grey = false;
        $scope.cardio_neutral_grey = false;
        $scope.cardio_poor_grey = false;
        $scope.cardio_vpoor_grey = false;

    }

    $scope.cardio_neutral = function() {
        window.cardioScore = 3;
        $scope.feedback.cardioScore = 3;
        if (!('cardioScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['cardioScore'] = 3;
        } else {
            $rootScope.overallScore['cardioScore'] = 3;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.cardio_definite_grey = false;
        $scope.cardio_excellent_grey = false;
        $scope.cardio_neutral_grey = true;
        $scope.cardio_poor_grey = false;
        $scope.cardio_vpoor_grey = false;

    }

    $scope.not_cardio_neutral = function() {
        window.cardioScore = 0;
        $scope.feedback.cardioScore = 0;
        if (!('cardioScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['cardioScore'] = 0;
        } else {
            $rootScope.overallScore['cardioScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);
        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.cardio_definite_grey = false;
        $scope.cardio_excellent_grey = false;
        $scope.cardio_neutral_grey = false;
        $scope.cardio_poor_grey = false;
        $scope.cardio_vpoor_grey = false;

    }

    $scope.cardio_poor = function() {
        window.cardioScore = 2;
        $scope.feedback.cardioScore = 2;
        if (!('cardioScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['cardioScore'] = 2;
        } else {
            $rootScope.overallScore['cardioScore'] = 2;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.cardio_definite_grey = false;
        $scope.cardio_excellent_grey = false;
        $scope.cardio_neutral_grey = false;
        $scope.cardio_poor_grey = true;
        $scope.cardio_vpoor_grey = false;

    }
    $scope.not_cardio_poor = function() {
        window.cardioScore = 0;
        $scope.feedback.cardioScore = 0;
        if (!('cardioScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['cardioScore'] = 0;
        } else {
            $rootScope.overallScore['cardioScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);
        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.cardio_definite_grey = false;
        $scope.cardio_excellent_grey = false;
        $scope.cardio_neutral_grey = false;
        $scope.cardio_poor_grey = false;
        $scope.cardio_vpoor_grey = false;

    }

    $scope.cardio_vpoor = function() {
        window.cardioScore = 1;
        $scope.feedback.cardioScore = 1;
        if (!('cardioScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['cardioScore'] = 1;
        } else {
            $rootScope.overallScore['cardioScore'] = 1;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.cardio_definite_grey = false;
        $scope.cardio_excellent_grey = false;
        $scope.cardio_neutral_grey = false;
        $scope.cardio_poor_grey = false;
        $scope.cardio_vpoor_grey = true;

    }

    $scope.not_cardio_vpoor = function() {
        window.cardioScore = 0;
        $scope.feedback.cardioScore = 0;
        if (!('cardioScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['cardioScore'] = 0;
        } else {
            $rootScope.overallScore['cardioScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);
        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.cardio_definite_grey = false;
        $scope.cardio_excellent_grey = false;
        $scope.cardio_neutral_grey = false;
        $scope.cardio_poor_grey = false;
        $scope.cardio_vpoor_grey = false;

    }

    $scope.ambulance1_definite = function() {

        window.ambulanceScore = 5;
        $scope.feedback.ambulanceScore = 5;
        if (!('ambulanceScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['ambulanceScore'] = 5;
        } else {
            $rootScope.overallScore['ambulanceScore'] = 5;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.ambulance1_definite_grey = true;
        $scope.ambulance1_excellent_grey = false;
        $scope.ambulance1_neutral_grey = false;
        $scope.ambulance1_poor_grey = false;
        $scope.ambulance1_vpoor_grey = false;

    }
    $scope.not_ambulance1_definite = function() {

        window.ambulanceScore = 0;
        $scope.feedback.ambulanceScore = 0;
        if (!('ambulanceScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['ambulanceScore'] = 0;
        } else {
            $rootScope.overallScore['ambulanceScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);
        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.ambulance1_definite_grey = false;
        $scope.ambulance1_excellent_grey = false;
        $scope.ambulance1_neutral_grey = false;
        $scope.ambulance1_poor_grey = false;
        $scope.ambulance1_vpoor_grey = false;

    }

    $scope.ambulance1_excellent = function() {

        window.ambulanceScore = 4;
        $scope.feedback.ambulanceScore = 4;
        if (!('ambulanceScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['ambulanceScore'] = 4;
        } else {
            $rootScope.overallScore['ambulanceScore'] = 4;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.ambulance1_definite_grey = false;
        $scope.ambulance1_excellent_grey = true;
        $scope.ambulance1_neutral_grey = false;
        $scope.ambulance1_poor_grey = false;
        $scope.ambulance1_vpoor_grey = false;

    }
    $scope.not_ambulance1_excellent = function() {

        window.ambulanceScore = 0;
        $scope.feedback.ambulanceScore = 0;
        if (!('ambulanceScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['ambulanceScore'] = 0;
        } else {
            $rootScope.overallScore['ambulanceScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);
        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.ambulance1_definite_grey = false;
        $scope.ambulance1_excellent_grey = false;
        $scope.ambulance1_neutral_grey = false;
        $scope.ambulance1_poor_grey = false;
        $scope.ambulance1_vpoor_grey = false;

    }

    $scope.ambulance1_neutral = function() {

        window.ambulanceScore = 3;
        $scope.feedback.ambulanceScore = 3;
        if (!('ambulanceScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['ambulanceScore'] = 3;
        } else {
            $rootScope.overallScore['ambulanceScore'] = 3;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.ambulance1_definite_grey = false;
        $scope.ambulance1_excellent_grey = false;
        $scope.ambulance1_neutral_grey = true;
        $scope.ambulance1_poor_grey = false;
        $scope.ambulance1_vpoor_grey = false;

    }

    $scope.not_ambulance1_neutral = function() {

        window.ambulanceScore = 0;
        $scope.feedback.ambulanceScore = 0;
        if (!('ambulanceScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['ambulanceScore'] = 0;
        } else {
            $rootScope.overallScore['ambulanceScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);
        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.ambulance1_definite_grey = false;
        $scope.ambulance1_excellent_grey = false;
        $scope.ambulance1_neutral_grey = false;
        $scope.ambulance1_poor_grey = false;
        $scope.ambulance1_vpoor_grey = false;

    }


    $scope.ambulance1_poor = function() {
		$scope.diagnosticReview = true;
        window.ambulanceScore = 2;
        $scope.feedback.ambulanceScore = 2;
        if (!('ambulanceScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['ambulanceScore'] = 2;
        } else {
            $rootScope.overallScore['ambulanceScore'] = 2;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.ambulance1_definite_grey = false;
        $scope.ambulance1_excellent_grey = false;
        $scope.ambulance1_neutral_grey = false;
        $scope.ambulance1_poor_grey = true;
        $scope.ambulance1_vpoor_grey = false;

    }
    $scope.not_ambulance1_poor = function() {

        window.ambulanceScore = 0;
        $scope.feedback.ambulanceScore = 0;
        if (!('ambulanceScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['ambulanceScore'] = 0;
        } else {
            $rootScope.overallScore['ambulanceScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);
        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.ambulance1_definite_grey = false;
        $scope.ambulance1_excellent_grey = false;
        $scope.ambulance1_neutral_grey = false;
        $scope.ambulance1_poor_grey = false;
        $scope.ambulance1_vpoor_grey = false;

    }

    $scope.ambulance1_vpoor = function() {
		$scope.diagnosticReview = true;
        window.ambulanceScore = 1;
        $scope.feedback.ambulanceScore = 1;
        if (!('ambulanceScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['ambulanceScore'] = 1;
        } else {
            $rootScope.overallScore['ambulanceScore'] = 1;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.ambulance1_definite_grey = false;
        $scope.ambulance1_excellent_grey = false;
        $scope.ambulance1_neutral_grey = false;
        $scope.ambulance1_poor_grey = false;
        $scope.ambulance1_vpoor_grey = true;

    }
    $scope.not_ambulance1_vpoor = function() {

        window.ambulanceScore = 0;
        $scope.feedback.ambulanceScore = 0;
        if (!('ambulanceScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['ambulanceScore'] = 0;
        } else {
            $rootScope.overallScore['ambulanceScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);
        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.ambulance1_definite_grey = false;
        $scope.ambulance1_excellent_grey = false;
        $scope.ambulance1_neutral_grey = false;
        $scope.ambulance1_poor_grey = false;
        $scope.ambulance1_vpoor_grey = false;

    }




    $scope.internal_definite = function() {

        window.internalScore = 5;
        $scope.feedback.internalScore = 5;
        if (!('internalScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['internalScore'] = 5;
        } else {
            $rootScope.overallScore['internalScore'] = 5;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.internal_definite_grey = true;
        $scope.internal_excellent_grey = false;
        $scope.internal_neutral_grey = false;
        $scope.internal_poor_grey = false;
        $scope.internal_vpoor_grey = false;

    }

    $scope.not_internal_definite = function() {

        window.internalScore = 0;
        $scope.feedback.internalScore = 0;
        if (!('internalScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['internalScore'] = 0;
        } else {
            $rootScope.overallScore['internalScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);
        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.internal_definite_grey = false;
        $scope.internal_excellent_grey = false;
        $scope.internal_neutral_grey = false;
        $scope.internal_poor_grey = false;
        $scope.internal_vpoor_grey = false;

    }

    $scope.internal_excellent = function() {

        window.internalScore = 4;
        $scope.feedback.internalScore = 4;
        if (!('internalScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['internalScore'] = 4;
        } else {
            $rootScope.overallScore['internalScore'] = 4;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.internal_definite_grey = false;
        $scope.internal_excellent_grey = true;
        $scope.internal_neutral_grey = false;
        $scope.internal_poor_grey = false;
        $scope.internal_vpoor_grey = false;

    }
    $scope.not_internal_excellent = function() {

        window.internalScore = 0;
        $scope.feedback.internalScore = 0;
        if (!('internalScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['internalScore'] = 0;
        } else {
            $rootScope.overallScore['internalScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);
        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.internal_definite_grey = false;
        $scope.internal_excellent_grey = false;
        $scope.internal_neutral_grey = false;
        $scope.internal_poor_grey = false;
        $scope.internal_vpoor_grey = false;

    }

    $scope.internal_neutral = function() {

        window.internalScore = 3;
        $scope.feedback.internalScore = 3;
        if (!('internalScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['internalScore'] = 3;
        } else {
            $rootScope.overallScore['internalScore'] = 3;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.internal_definite_grey = false;
        $scope.internal_excellent_grey = false;
        $scope.internal_neutral_grey = true;
        $scope.internal_poor_grey = false;
        $scope.internal_vpoor_grey = false;

    }
    $scope.not_internal_neutral = function() {

        window.internalScore = 0;
        $scope.feedback.internalScore = 0;
        if (!('internalScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['internalScore'] = 0;
        } else {
            $rootScope.overallScore['internalScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);
        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.internal_definite_grey = false;
        $scope.internal_excellent_grey = false;
        $scope.internal_neutral_grey = false;
        $scope.internal_poor_grey = false;
        $scope.internal_vpoor_grey = false;

    }

    $scope.internal_poor = function() {
		$scope.diagnosticReview = true;
        window.internalScore = 2;
        $scope.feedback.internalScore = 2;
        if (!('internalScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['internalScore'] = 2;
        } else {
            $rootScope.overallScore['internalScore'] = 2;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.internal_definite_grey = false;
        $scope.internal_excellent_grey = false;
        $scope.internal_neutral_grey = false;
        $scope.internal_poor_grey = true;
        $scope.internal_vpoor_grey = false;

    }
    $scope.not_internal_poor = function() {

        window.internalScore = 0;
        $scope.feedback.internalScore = 0;
        if (!('internalScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['internalScore'] = 0;
        } else {
            $rootScope.overallScore['internalScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);
        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.internal_definite_grey = false;
        $scope.internal_excellent_grey = false;
        $scope.internal_neutral_grey = false;
        $scope.internal_poor_grey = false;
        $scope.internal_vpoor_grey = false;

    }

    $scope.internal_vpoor = function() {
		$scope.diagnosticReview = true;
        window.internalScore = 1;
        $scope.feedback.internalScore = 1;
        if (!('internalScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['internalScore'] = 1;
        } else {
            $rootScope.overallScore['internalScore'] = 1;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.internal_definite_grey = false;
        $scope.internal_excellent_grey = false;
        $scope.internal_neutral_grey = false;
        $scope.internal_poor_grey = false;
        $scope.internal_vpoor_grey = true;

    }
    $scope.not_internal_vpoor = function() {

        window.internalScore = 0;
        $scope.feedback.internalScore = 0;
        if (!('internalScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['internalScore'] = 0;
        } else {
            $rootScope.overallScore['internalScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);
        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.internal_definite_grey = false;
        $scope.internal_excellent_grey = false;
        $scope.internal_neutral_grey = false;
        $scope.internal_poor_grey = false;
        $scope.internal_vpoor_grey = false;

    }

    $scope.guest_definite = function() {
        window.guestScore = 5;
        $scope.feedback.guestScore = 5;
        if (!('guestScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['guestScore'] = 5;
        } else {
            $rootScope.overallScore['guestScore'] = 5;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.guest_definite_grey = true;
        $scope.guest_excellent_grey = false;
        $scope.guest_neutral_grey = false;
        $scope.guest_poor_grey = false;
        $scope.guest_vpoor_grey = false;

    }

    $scope.not_guest_definite = function() {
        window.guestScore = 0;
        $scope.feedback.guestScore = 0;
        if (!('guestScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['guestScore'] = 0;
        } else {
            $rootScope.overallScore['guestScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);
        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.guest_definite_grey = false;
        $scope.guest_excellent_grey = false;
        $scope.guest_neutral_grey = false;
        $scope.guest_poor_grey = false;
        $scope.guest_vpoor_grey = false;

    }

    $scope.guest_excellent = function() {
        window.guestScore = 4;
        $scope.feedback.guestScore = 4;
        if (!('guestScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['guestScore'] = 4;
        } else {
            $rootScope.overallScore['guestScore'] = 4;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.guest_definite_grey = false;
        $scope.guest_excellent_grey = true;
        $scope.guest_neutral_grey = false;
        $scope.guest_poor_grey = false;
        $scope.guest_vpoor_grey = false;

    }

    $scope.not_guest_excellent = function() {
        window.guestScore = 0;
        $scope.feedback.guestScore = 0;
        if (!('guestScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['guestScore'] = 0;
        } else {
            $rootScope.overallScore['guestScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);
        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.guest_definite_grey = false;
        $scope.guest_excellent_grey = false;
        $scope.guest_neutral_grey = false;
        $scope.guest_poor_grey = false;
        $scope.guest_vpoor_grey = false;

    }

    $scope.guest_neutral = function() {
        window.guestScore = 3;
        $scope.feedback.guestScore = 3;
        if (!('guestScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['guestScore'] = 3;
        } else {
            $rootScope.overallScore['guestScore'] = 3;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.guest_definite_grey = false;
        $scope.guest_excellent_grey = false;
        $scope.guest_neutral_grey = true;
        $scope.guest_poor_grey = false;
        $scope.guest_vpoor_grey = false;

    }
    $scope.not_guest_neutral = function() {
        window.guestScore = 0;
        $scope.feedback.guestScore = 0;
        if (!('guestScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['guestScore'] = 0;
        } else {
            $rootScope.overallScore['guestScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);
        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.guest_definite_grey = false;
        $scope.guest_excellent_grey = false;
        $scope.guest_neutral_grey = false;
        $scope.guest_poor_grey = false;
        $scope.guest_vpoor_grey = false;

    }

    $scope.guest_poor = function() {
        window.guestScore = 2;
        $scope.feedback.guestScore = 2;
        if (!('guestScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['guestScore'] = 2;
        } else {
            $rootScope.overallScore['guestScore'] = 2;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.guest_definite_grey = false;
        $scope.guest_excellent_grey = false;
        $scope.guest_neutral_grey = false;
        $scope.guest_poor_grey = true;
        $scope.guest_vpoor_grey = false;

    }

    $scope.not_guest_poor = function() {
        window.guestScore = 0;
        $scope.feedback.guestScore = 0;
        if (!('guestScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['guestScore'] = 0;
        } else {
            $rootScope.overallScore['guestScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);
        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.guest_definite_grey = false;
        $scope.guest_excellent_grey = false;
        $scope.guest_neutral_grey = false;
        $scope.guest_poor_grey = false;
        $scope.guest_vpoor_grey = false;

    }

    $scope.guest_vpoor = function() {
        window.guestScore = 1;
        $scope.feedback.guestScore = 1;
        if (!('guestScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['guestScore'] = 1;
        } else {
            $rootScope.overallScore['guestScore'] = 1;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.guest_definite_grey = false;
        $scope.guest_excellent_grey = false;
        $scope.guest_neutral_grey = false;
        $scope.guest_poor_grey = false;
        $scope.guest_vpoor_grey = true;

    }

    $scope.not_guest_vpoor = function() {
        window.guestScore = 0;
        $scope.feedback.guestScore = 0;
        if (!('guestScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['guestScore'] = 0;
        } else {
            $rootScope.overallScore['guestScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);
        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.guest_definite_grey = false;
        $scope.guest_excellent_grey = false;
        $scope.guest_neutral_grey = false;
        $scope.guest_poor_grey = false;
        $scope.guest_vpoor_grey = false;

    }

    $scope.admission_definite = function() {
        window.admissionScore = 5;
        $scope.feedback.admissionScore = 5;
        if (!('admissionScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['admissionScore'] = 5;
        } else {
            $rootScope.overallScore['admissionScore'] = 5;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.admission_definite_grey = true;
        $scope.admission_excellent_grey = false;
        $scope.admission_neutral_grey = false;
        $scope.admission_poor_grey = false;
        $scope.admission_vpoor_grey = false;

    }
    $scope.not_admission_definite = function() {
        window.admissionScore = 0;
        $scope.feedback.admissionScore = 0;
        if (!('admissionScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['admissionScore'] = 0;
        } else {
            $rootScope.overallScore['admissionScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);
        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.admission_definite_grey = false;
        $scope.admission_excellent_grey = false;
        $scope.admission_neutral_grey = false;
        $scope.admission_poor_grey = false;
        $scope.admission_vpoor_grey = false;

    }

    $scope.admission_excellent = function() {
        window.admissionScore = 4;
        $scope.feedback.admissionScore = 4;
        if (!('admissionScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['admissionScore'] = 4;
        } else {
            $rootScope.overallScore['admissionScore'] = 4;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.admission_definite_grey = false;
        $scope.admission_excellent_grey = true;
        $scope.admission_neutral_grey = false;
        $scope.admission_poor_grey = false;
        $scope.admission_vpoor_grey = false;

    }

    $scope.not_admission_excellent = function() {
        window.admissionScore = 0;
        $scope.feedback.admissionScore = 0;
        if (!('admissionScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['admissionScore'] = 0;
        } else {
            $rootScope.overallScore['admissionScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);
        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.admission_definite_grey = false;
        $scope.admission_excellent_grey = false;
        $scope.admission_neutral_grey = false;
        $scope.admission_poor_grey = false;
        $scope.admission_vpoor_grey = false;

    }

    $scope.admission_neutral = function() {
        window.admissionScore = 3;
        $scope.feedback.admissionScore = 3;
        if (!('admissionScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['admissionScore'] = 3;
        } else {
            $rootScope.overallScore['admissionScore'] = 3;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.admission_definite_grey = false;
        $scope.admission_excellent_grey = false;
        $scope.admission_neutral_grey = true;
        $scope.admission_poor_grey = false;
        $scope.admission_vpoor_grey = false;

    }

    $scope.not_admission_neutral = function() {
        window.admissionScore = 0;
        $scope.feedback.admissionScore = 0;
        if (!('admissionScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['admissionScore'] = 0;
        } else {
            $rootScope.overallScore['admissionScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);
        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.admission_definite_grey = false;
        $scope.admission_excellent_grey = false;
        $scope.admission_neutral_grey = false;
        $scope.admission_poor_grey = false;
        $scope.admission_vpoor_grey = false;

    }

    $scope.admission_poor = function() {
        window.admissionScore = 2;
        $scope.feedback.admissionScore = 2;
        if (!('admissionScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['admissionScore'] = 2;
        } else {
            $rootScope.overallScore['admissionScore'] = 2;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.admission_definite_grey = false;
        $scope.admission_excellent_grey = false;
        $scope.admission_neutral_grey = false;
        $scope.admission_poor_grey = true;
        $scope.admission_vpoor_grey = false;

    }

    $scope.not_admission_poor = function() {
        window.admissionScore = 0;
        $scope.feedback.admissionScore = 0;
        if (!('admissionScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['admissionScore'] = 0;
        } else {
            $rootScope.overallScore['admissionScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);
        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.admission_definite_grey = false;
        $scope.admission_excellent_grey = false;
        $scope.admission_neutral_grey = false;
        $scope.admission_poor_grey = false;
        $scope.admission_vpoor_grey = false;

    }

    $scope.admission_vpoor = function() {
        window.admissionScore = 1;
        $scope.feedback.admissionScore = 1;
        if (!('admissionScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['admissionScore'] = 1;
        } else {
            $rootScope.overallScore['admissionScore'] = 1;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.admission_definite_grey = false;
        $scope.admission_excellent_grey = false;
        $scope.admission_neutral_grey = false;
        $scope.admission_poor_grey = false;
        $scope.admission_vpoor_grey = true;

    }

    $scope.not_admission_vpoor = function() {
        window.admissionScore = 0;
        $scope.feedback.admissionScore = 0;
        if (!('admissionScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['admissionScore'] = 0;
        } else {
            $rootScope.overallScore['admissionScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);
        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.admission_definite_grey = false;
        $scope.admission_excellent_grey = false;
        $scope.admission_neutral_grey = false;
        $scope.admission_poor_grey = false;
        $scope.admission_vpoor_grey = false;

    }

    $scope.discharge_definite = function() {
        window.dischargeScore = 5;
        $scope.feedback.dischargeScore = 5;
        if (!('dischargeScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['dischargeScore'] = 5;
        } else {
            $rootScope.overallScore['dischargeScore'] = 5;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }


        $scope.discharge_definite_grey = true;
        $scope.discharge_excellent_grey = false;
        $scope.discharge_neutral_grey = false;
        $scope.discharge_poor_grey = false;
        $scope.discharge_vpoor_grey = false;

    }

    $scope.not_discharge_definite = function() {

        window.dischargeScore = 0;
        $scope.feedback.dischargeScore = 0;
        if (!('dischargeScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['dischargeScore'] = 0;
        } else {
            $rootScope.overallScore['dischargeScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);
        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }


        $scope.discharge_definite_grey = false;
        $scope.discharge_excellent_grey = false;
        $scope.discharge_neutral_grey = false;
        $scope.discharge_poor_grey = false;
        $scope.discharge_vpoor_grey = false;

    }

    $scope.discharge_excellent = function() {

        window.dischargeScore = 4;
        $scope.feedback.dischargeScore = 4;
        if (!('dischargeScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['dischargeScore'] = 4;
        } else {
            $rootScope.overallScore['dischargeScore'] = 4;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.discharge_definite_grey = false;
        $scope.discharge_excellent_grey = true;
        $scope.discharge_neutral_grey = false;
        $scope.discharge_poor_grey = false;
        $scope.discharge_vpoor_grey = false;

    }
    $scope.not_discharge_excellent = function() {

        window.dischargeScore = 0;
        $scope.feedback.dischargeScore = 0;
        if (!('dischargeScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['dischargeScore'] = 0;
        } else {
            $rootScope.overallScore['dischargeScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);
        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.discharge_definite_grey = false;
        $scope.discharge_excellent_grey = false;
        $scope.discharge_neutral_grey = false;
        $scope.discharge_poor_grey = false;
        $scope.discharge_vpoor_grey = false;

    }

    $scope.discharge_neutral = function() {

        window.dischargeScore = 3;
        $scope.feedback.dischargeScore = 3;
        if (!('dischargeScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['dischargeScore'] = 3;
        } else {
            $rootScope.overallScore['dischargeScore'] = 3;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.discharge_definite_grey = false;
        $scope.discharge_excellent_grey = false;
        $scope.discharge_neutral_grey = true;
        $scope.discharge_poor_grey = false;
        $scope.discharge_vpoor_grey = false;

    }
    $scope.not_discharge_neutral = function() {

        window.dischargeScore = 0;
        $scope.feedback.dischargeScore = 0;
        if (!('dischargeScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['dischargeScore'] = 0;
        } else {
            $rootScope.overallScore['dischargeScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);
        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.discharge_definite_grey = false;
        $scope.discharge_excellent_grey = false;
        $scope.discharge_neutral_grey = false;
        $scope.discharge_poor_grey = false;
        $scope.discharge_vpoor_grey = false;

    }

    $scope.discharge_poor = function() {
		$scope.billingReview = true;
        window.dischargeScore = 2;
        $scope.feedback.dischargeScore = 2;
        if (!('dischargeScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['dischargeScore'] = 2;
        } else {
            $rootScope.overallScore['dischargeScore'] = 2;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.discharge_definite_grey = false;
        $scope.discharge_excellent_grey = false;
        $scope.discharge_neutral_grey = false;
        $scope.discharge_poor_grey = true;
        $scope.discharge_vpoor_grey = false;

    }

    $scope.not_discharge_poor = function() {

        window.dischargeScore = 0;
        $scope.feedback.dischargeScore = 0;
        if (!('dischargeScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['dischargeScore'] = 0;
        } else {
            $rootScope.overallScore['dischargeScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);
        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.discharge_definite_grey = false;
        $scope.discharge_excellent_grey = false;
        $scope.discharge_neutral_grey = false;
        $scope.discharge_poor_grey = false;
        $scope.discharge_vpoor_grey = false;

    }

    $scope.discharge_vpoor = function() {
		$scope.billingReview = true;
        window.dischargeScore = 1;
        $scope.feedback.dischargeScore = 1;
        if (!('dischargeScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['dischargeScore'] = 1;
        } else {
            $rootScope.overallScore['dischargeScore'] = 1;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.discharge_definite_grey = false;
        $scope.discharge_excellent_grey = false;
        $scope.discharge_neutral_grey = false;
        $scope.discharge_poor_grey = false;
        $scope.discharge_vpoor_grey = true;

    }
    $scope.not_discharge_vpoor = function() {

        window.dischargeScore = 0;
        $scope.feedback.dischargeScore = 0;
        if (!('dischargeScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['dischargeScore'] = 0;
        } else {
            $rootScope.overallScore['dischargeScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);
        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.discharge_definite_grey = false;
        $scope.discharge_excellent_grey = false;
        $scope.discharge_neutral_grey = false;
        $scope.discharge_poor_grey = false;
        $scope.discharge_vpoor_grey = false;

    }

    $scope.billing_definite = function() {
		$scope.dietaryReview = false;
        window.timelyServiceScore = 5;
        $scope.feedback.timelyServiceScore = 5;
        if (!('timelyServiceScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['timelyServiceScore'] = 5;
        } else {
            $rootScope.overallScore['timelyServiceScore'] = 5;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.billing_definite_grey = true;
        $scope.billing_excellent_grey = false;
        $scope.billing_neutral_grey = false;
        $scope.billing_poor_grey = false;
        $scope.billing_vpoor_grey = false;

    }
    $scope.not_billing_definite = function() {
		$scope.dietaryReview = false;
        window.timelyServiceScore = 0;
        $scope.feedback.timelyServiceScore = 0;
        if (!('timelyServiceScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['timelyServiceScore'] = 0;
        } else {
            $rootScope.overallScore['timelyServiceScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);
        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.billing_definite_grey = false;
        $scope.billing_excellent_grey = false;
        $scope.billing_neutral_grey = false;
        $scope.billing_poor_grey = false;
        $scope.billing_vpoor_grey = false;

    }

    $scope.billing_excellent = function() {
		$scope.dietaryReview = false;
        window.timelyServiceScore = 4;
        $scope.feedback.timelyServiceScore = 4;
        if (!('timelyServiceScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['timelyServiceScore'] = 4;
        } else {
            $rootScope.overallScore['timelyServiceScore'] = 4;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.billing_definite_grey = false;
        $scope.billing_excellent_grey = true;
        $scope.billing_neutral_grey = false;
        $scope.billing_poor_grey = false;
        $scope.billing_vpoor_grey = false;

    }
    $scope.not_billing_excellent = function() {
		$scope.dietaryReview = false;
        window.timelyServiceScore = 0;
        $scope.feedback.timelyServiceScore = 0;
        if (!('timelyServiceScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['timelyServiceScore'] = 0;
        } else {
            $rootScope.overallScore['timelyServiceScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);
        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.billing_definite_grey = false;
        $scope.billing_excellent_grey = false;
        $scope.billing_neutral_grey = false;
        $scope.billing_poor_grey = false;
        $scope.billing_vpoor_grey = false;

    }

    $scope.billing_neutral = function() {
		$scope.dietaryReview = false;
        window.timelyServiceScore = 3;
        $scope.feedback.timelyServiceScore = 3;
        if (!('timelyServiceScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['timelyServiceScore'] = 3;
        } else {
            $rootScope.overallScore['timelyServiceScore'] = 3;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }


        $scope.billing_definite_grey = false;
        $scope.billing_excellent_grey = false;
        $scope.billing_neutral_grey = true;
        $scope.billing_poor_grey = false;
        $scope.billing_vpoor_grey = false;

    }
    $scope.not_billing_neutral = function() {
		$scope.dietaryReview = false;
        window.timelyServiceScore = 0;
        $scope.feedback.timelyServiceScore = 0;
        if (!('timelyServiceScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['timelyServiceScore'] = 0;
        } else {
            $rootScope.overallScore['timelyServiceScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);
        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }


        $scope.billing_definite_grey = false;
        $scope.billing_excellent_grey = false;
        $scope.billing_neutral_grey = false;
        $scope.billing_poor_grey = false;
        $scope.billing_vpoor_grey = false;

    }

    $scope.billing_poor = function() {
		$scope.dietaryReview = true;
        window.timelyServiceScore = 2;
        $scope.feedback.timelyServiceScore = 2;
        if (!('timelyServiceScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['timelyServiceScore'] = 2;
        } else {
            $rootScope.overallScore['timelyServiceScore'] = 2;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.billing_definite_grey = false;
        $scope.billing_excellent_grey = false;
        $scope.billing_neutral_grey = false;
        $scope.billing_poor_grey = true;
        $scope.billing_vpoor_grey = false;

    }

    $scope.not_billing_poor = function() {
		$scope.dietaryReview = false;
        window.timelyServiceScore = 0;
        $scope.feedback.timelyServiceScore = 0;
        if (!('timelyServiceScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['timelyServiceScore'] = 0;
        } else {
            $rootScope.overallScore['timelyServiceScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);
        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.billing_definite_grey = false;
        $scope.billing_excellent_grey = false;
        $scope.billing_neutral_grey = false;
        $scope.billing_poor_grey = false;
        $scope.billing_vpoor_grey = false;

    }

    $scope.billing_vpoor = function() {
		$scope.dietaryReview = true;
        window.timelyServiceScore = 1;
        $scope.feedback.timelyServiceScore = 1;
        if (!('timelyServiceScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['timelyServiceScore'] = 1;
        } else {
            $rootScope.overallScore['timelyServiceScore'] = 1;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.billing_definite_grey = false;
        $scope.billing_excellent_grey = false;
        $scope.billing_neutral_grey = false;
        $scope.billing_poor_grey = false;
        $scope.billing_vpoor_grey = true;

    }

    $scope.not_billing_vpoor = function() {
		$scope.dietaryReview = false;
        window.timelyServiceScore = 0;
        $scope.feedback.timelyServiceScore = 0;
        if (!('timelyServiceScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['timelyServiceScore'] = 0;
        } else {
            $rootScope.overallScore['timelyServiceScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);
        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.billing_definite_grey = false;
        $scope.billing_excellent_grey = false;
        $scope.billing_neutral_grey = false;
        $scope.billing_poor_grey = false;
        $scope.billing_vpoor_grey = false;

    }

    $scope.ambience_definite = function() {

        window.ambienceScore = 5;
        $scope.feedback.ambienceScore = 5;
        if (!('ambienceScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['ambienceScore'] = 5;
        } else {
            $rootScope.overallScore['ambienceScore'] = 5;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.ambience_definite_grey = true;
        $scope.ambience_excellent_grey = false;
        $scope.ambience_neutral_grey = false;
        $scope.ambience_poor_grey = false;
        $scope.ambience_vpoor_grey = false;

    }

    $scope.not_ambience_definite = function() {

        window.ambienceScore = 0;
        $scope.feedback.ambienceScore = 0;
        if (!('ambienceScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['ambienceScore'] = 0;
        } else {
            $rootScope.overallScore['ambienceScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);
        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.ambience_definite_grey = false;
        $scope.ambience_excellent_grey = false;
        $scope.ambience_neutral_grey = false;
        $scope.ambience_poor_grey = false;
        $scope.ambience_vpoor_grey = false;

    }

    $scope.ambience_excellent = function() {

        window.ambienceScore = 4;
        $scope.feedback.ambienceScore = 4;
        if (!('ambienceScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['ambienceScore'] = 4;
        } else {
            $rootScope.overallScore['ambienceScore'] = 4;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.ambience_definite_grey = false;
        $scope.ambience_excellent_grey = true;
        $scope.ambience_neutral_grey = false;
        $scope.ambience_poor_grey = false;
        $scope.ambience_vpoor_grey = false;

    }

    $scope.not_ambience_excellent = function() {

        window.ambienceScore = 0;
        $scope.feedback.ambienceScore = 0;
        if (!('ambienceScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['ambienceScore'] = 0;
        } else {
            $rootScope.overallScore['ambienceScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);
        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.ambience_definite_grey = false;
        $scope.ambience_excellent_grey = false;
        $scope.ambience_neutral_grey = false;
        $scope.ambience_poor_grey = false;
        $scope.ambience_vpoor_grey = false;

    }

    $scope.ambience_neutral = function() {

        window.ambienceScore = 3;
        $scope.feedback.ambienceScore = 3;
        if (!('ambienceScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['ambienceScore'] = 3;
        } else {
            $rootScope.overallScore['ambienceScore'] = 3;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.ambience_definite_grey = false;
        $scope.ambience_excellent_grey = false;
        $scope.ambience_neutral_grey = true;
        $scope.ambience_poor_grey = false;
        $scope.ambience_vpoor_grey = false;

    }
    $scope.not_ambience_neutral = function() {

        window.ambienceScore = 0;
        $scope.feedback.ambienceScore = 0;
        if (!('ambienceScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['ambienceScore'] = 0;
        } else {
            $rootScope.overallScore['ambienceScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);
        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.ambience_definite_grey = false;
        $scope.ambience_excellent_grey = false;
        $scope.ambience_neutral_grey = false;
        $scope.ambience_poor_grey = false;
        $scope.ambience_vpoor_grey = false;

    }

    $scope.ambience_poor = function() {
		$scope.inRoomReview = true;
        window.ambienceScore = 2;
        $scope.feedback.ambienceScore = 2;
        if (!('ambienceScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['ambienceScore'] = 2;
        } else {
            $rootScope.overallScore['ambienceScore'] = 2;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.ambience_definite_grey = false;
        $scope.ambience_excellent_grey = false;
        $scope.ambience_neutral_grey = false;
        $scope.ambience_poor_grey = true;
        $scope.ambience_vpoor_grey = false;

    }

    $scope.not_ambience_poor = function() {

        window.ambienceScore = 0;
        $scope.feedback.ambienceScore = 0;
        if (!('ambienceScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['ambienceScore'] = 0;
        } else {
            $rootScope.overallScore['ambienceScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);
        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.ambience_definite_grey = false;
        $scope.ambience_excellent_grey = false;
        $scope.ambience_neutral_grey = false;
        $scope.ambience_poor_grey = false;
        $scope.ambience_vpoor_grey = false;

    }

    $scope.ambience_vpoor = function() {
		$scope.inRoomReview = true;
        window.ambienceScore = 1;
        $scope.feedback.ambienceScore = 1;
        if (!('ambienceScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['ambienceScore'] = 1;
        } else {
            $rootScope.overallScore['ambienceScore'] = 1;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.ambience_definite_grey = false;
        $scope.ambience_excellent_grey = false;
        $scope.ambience_neutral_grey = false;
        $scope.ambience_poor_grey = false;
        $scope.ambience_vpoor_grey = true;

    }

    $scope.not_ambience_vpoor = function() {

        window.ambienceScore = 0;
        $scope.feedback.ambienceScore = 0;
        if (!('ambienceScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['ambienceScore'] = 0;
        } else {
            $rootScope.overallScore['ambienceScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);
        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.ambience_definite_grey = false;
        $scope.ambience_excellent_grey = false;
        $scope.ambience_neutral_grey = false;
        $scope.ambience_poor_grey = false;
        $scope.ambience_vpoor_grey = false;

    }

    $scope.dietician_definite = function() {
		$scope.dietaryReview = false;
        window.dieticianScore = 5;
        $scope.feedback.dieticianScore = 5;
        if (!('dieticianScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['dieticianScore'] = 5;
        } else {
            $rootScope.overallScore['dieticianScore'] = 5;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.dietician_definite_grey = true;
        $scope.dietician_excellent_grey = false;
        $scope.dietician_neutral_grey = false;
        $scope.dietician_poor_grey = false;
        $scope.dietician_vpoor_grey = false;

    }
    $scope.not_dietician_definite = function() {
		$scope.dietaryReview = false;
        window.dieticianScore = 0;
        $scope.feedback.dieticianScore = 0;
        if (!('dieticianScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['dieticianScore'] = 0;
        } else {
            $rootScope.overallScore['dieticianScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);
        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.dietician_definite_grey = false;
        $scope.dietician_excellent_grey = false;
        $scope.dietician_neutral_grey = false;
        $scope.dietician_poor_grey = false;
        $scope.dietician_vpoor_grey = false;

    }

    $scope.dietician_excellent = function() {
		$scope.dietaryReview = false;
        window.dieticianScore = 4;
        $scope.feedback.dieticianScore = 4;
        if (!('dieticianScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['dieticianScore'] = 4;
        } else {
            $rootScope.overallScore['dieticianScore'] = 4;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.dietician_definite_grey = false;
        $scope.dietician_excellent_grey = true;
        $scope.dietician_neutral_grey = false;
        $scope.dietician_poor_grey = false;
        $scope.dietician_vpoor_grey = false;

    }
    $scope.not_dietician_excellent = function() {
		$scope.dietaryReview = false;
        window.dieticianScore = 0;
        $scope.feedback.dieticianScore = 0;
        if (!('dieticianScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['dieticianScore'] = 0;
        } else {
            $rootScope.overallScore['dieticianScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);
        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.dietician_definite_grey = false;
        $scope.dietician_excellent_grey = false;
        $scope.dietician_neutral_grey = false;
        $scope.dietician_poor_grey = false;
        $scope.dietician_vpoor_grey = false;

    }

    $scope.dietician_neutral = function() {
		$scope.dietaryReview = false;
        window.dieticianScore = 3;
        $scope.feedback.dieticianScore = 3;
        if (!('dieticianScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['dieticianScore'] = 3;
        } else {
            $rootScope.overallScore['dieticianScore'] = 3;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.dietician_definite_grey = false;
        $scope.dietician_excellent_grey = false;
        $scope.dietician_neutral_grey = true;
        $scope.dietician_poor_grey = false;
        $scope.dietician_vpoor_grey = false;

    }
    $scope.not_dietician_neutral = function() {
		$scope.dietaryReview = false;
        window.dieticianScore = 0;
        $scope.feedback.dieticianScore = 0;
        if (!('dieticianScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['dieticianScore'] = 0;
        } else {
            $rootScope.overallScore['dieticianScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);
        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.dietician_definite_grey = false;
        $scope.dietician_excellent_grey = false;
        $scope.dietician_neutral_grey = false;
        $scope.dietician_poor_grey = false;
        $scope.dietician_vpoor_grey = false;

    }

    $scope.dietician_poor = function() {
		$scope.dietaryReview = true;
        window.dieticianScore = 2;
        $scope.feedback.dieticianScore = 2;
        if (!('dieticianScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['dieticianScore'] = 2;
        } else {
            $rootScope.overallScore['dieticianScore'] = 2;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.dietician_definite_grey = false;
        $scope.dietician_excellent_grey = false;
        $scope.dietician_neutral_grey = false;
        $scope.dietician_poor_grey = true;
        $scope.dietician_vpoor_grey = false;

    }
    $scope.not_dietician_poor = function() {
		$scope.dietaryReview = false;
        window.dieticianScore = 0;
        $scope.feedback.dieticianScore = 0;
        if (!('dieticianScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['dieticianScore'] = 0;
        } else {
            $rootScope.overallScore['dieticianScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);
        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.dietician_definite_grey = false;
        $scope.dietician_excellent_grey = false;
        $scope.dietician_neutral_grey = false;
        $scope.dietician_poor_grey = false;
        $scope.dietician_vpoor_grey = false;

    }

    $scope.dietician_vpoor = function() {
		$scope.dietaryReview = true;
        window.dieticianScore = 1;
        $scope.feedback.dieticianScore = 1;
        if (!('dieticianScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['dieticianScore'] = 1;
        } else {
            $rootScope.overallScore['dieticianScore'] = 1;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.dietician_definite_grey = false;
        $scope.dietician_excellent_grey = false;
        $scope.dietician_neutral_grey = false;
        $scope.dietician_poor_grey = false;
        $scope.dietician_vpoor_grey = true;

    }

    $scope.not_dietician_vpoor = function() {
		$scope.dietaryReview = false;
        window.dieticianScore = 0;
        $scope.feedback.dieticianScore = 0;
        if (!('dieticianScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['dieticianScore'] = 0;
        } else {
            $rootScope.overallScore['dieticianScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);
        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.dietician_definite_grey = false;
        $scope.dietician_excellent_grey = false;
        $scope.dietician_neutral_grey = false;
        $scope.dietician_poor_grey = false;
        $scope.dietician_vpoor_grey = false;

    }

    $scope.foodQual_definite = function() {
		$scope.dietaryReview = false;
        window.foodQualScore = 5;
        $scope.feedback.foodQualScore = 5;
        if (!('foodQualScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['foodQualScore'] = 4;
        } else {
            $rootScope.overallScore['foodQualScore'] = 4;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.foodQual_definite_grey = true;
        $scope.foodQual_excellent_grey = false;
        $scope.foodQual_neutral_grey = false;
        $scope.foodQual_poor_grey = false;
        $scope.foodQual_vpoor_grey = false;

    }

    $scope.not_foodQual_definite = function() {
		$scope.dietaryReview = false;
        window.foodQualScore = 0;
        $scope.feedback.foodQualScore = 0;
        if (!('foodQualScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['foodQualScore'] = 0;
        } else {
            $rootScope.overallScore['foodQualScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);
        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.foodQual_definite_grey = false;
        $scope.foodQual_excellent_grey = false;
        $scope.foodQual_neutral_grey = false;
        $scope.foodQual_poor_grey = false;
        $scope.foodQual_vpoor_grey = false;

    }

    $scope.foodQual_excellent = function() {
		$scope.dietaryReview = false;
        window.foodQualScore = 4;
        $scope.feedback.foodQualScore = 4;
        if (!('foodQualScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['foodQualScore'] = 4;
        } else {
            $rootScope.overallScore['foodQualScore'] = 4;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.foodQual_definite_grey = false;
        $scope.foodQual_excellent_grey = true;
        $scope.foodQual_neutral_grey = false;
        $scope.foodQual_poor_grey = false;
        $scope.foodQual_vpoor_grey = false;

    }

    $scope.not_foodQual_excellent = function() {
		$scope.dietaryReview = false;
        window.foodQualScore = 0;
        $scope.feedback.foodQualScore = 0;
        if (!('foodQualScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['foodQualScore'] = 0;
        } else {
            $rootScope.overallScore['foodQualScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);
        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.foodQual_definite_grey = false;
        $scope.foodQual_excellent_grey = false;
        $scope.foodQual_neutral_grey = false;
        $scope.foodQual_poor_grey = false;
        $scope.foodQual_vpoor_grey = false;

    }

    $scope.foodQual_neutral = function() {
		$scope.dietaryReview = false;
        window.foodQualScore = 3;
        $scope.feedback.foodQualScore = 3;
        if (!('foodQualScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['foodQualScore'] = 3;
        } else {
            $rootScope.overallScore['foodQualScore'] = 3;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.foodQual_definite_grey = false;
        $scope.foodQual_excellent_grey = false;
        $scope.foodQual_neutral_grey = true;
        $scope.foodQual_poor_grey = false;
        $scope.foodQual_vpoor_grey = false;

    }

    $scope.not_foodQual_neutral = function() {
		$scope.dietaryReview = false;
        window.foodQualScore = 0;
        $scope.feedback.foodQualScore = 0;
        if (!('foodQualScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['foodQualScore'] = 0;
        } else {
            $rootScope.overallScore['foodQualScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);
        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.foodQual_definite_grey = false;
        $scope.foodQual_excellent_grey = false;
        $scope.foodQual_neutral_grey = false;
        $scope.foodQual_poor_grey = false;
        $scope.foodQual_vpoor_grey = false;

    }

    $scope.foodQual_poor = function() {
		$scope.dietaryReview = true;
        window.foodQualScore = 2;
        $scope.feedback.foodQualScore = 2;
        if (!('foodQualScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['foodQualScore'] = 2;
        } else {
            $rootScope.overallScore['foodQualScore'] = 2;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.foodQual_definite_grey = false;
        $scope.foodQual_excellent_grey = false;
        $scope.foodQual_neutral_grey = false;
        $scope.foodQual_poor_grey = true;
        $scope.foodQual_vpoor_grey = false;

    }

    $scope.not_foodQual_poor = function() {
		$scope.dietaryReview = false;
        window.foodQualScore = 0;
        $scope.feedback.foodQualScore = 0;
        if (!('foodQualScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['foodQualScore'] = 0;
        } else {
            $rootScope.overallScore['foodQualScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);
        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.foodQual_definite_grey = false;
        $scope.foodQual_excellent_grey = false;
        $scope.foodQual_neutral_grey = false;
        $scope.foodQual_poor_grey = false;
        $scope.foodQual_vpoor_grey = false;

    }

    $scope.foodQual_vpoor = function() {
		$scope.dietaryReview = true;
        window.foodQualScore = 1;
        $scope.feedback.foodQualScore = 1;
        if (!('foodQualScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['foodQualScore'] = 1;
        } else {
            $rootScope.overallScore['foodQualScore'] = 1;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.foodQual_definite_grey = false;
        $scope.foodQual_excellent_grey = false;
        $scope.foodQual_neutral_grey = false;
        $scope.foodQual_poor_grey = false;
        $scope.foodQual_vpoor_grey = true;

    }

    $scope.not_foodQual_vpoor = function() {
		$scope.dietaryReview = false;
        window.foodQualScore = 0;
        $scope.feedback.foodQualScore = 0;
        if (!('foodQualScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['foodQualScore'] = 0;
        } else {
            $rootScope.overallScore['foodQualScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);
        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.foodQual_definite_grey = false;
        $scope.foodQual_excellent_grey = false;
        $scope.foodQual_neutral_grey = false;
        $scope.foodQual_poor_grey = false;
        $scope.foodQual_vpoor_grey = false;

    }

    $scope.foodServ_definite = function() {

        window.queryHandlingScore = 5;
        $scope.feedback.queryHandlingScore = 5;
        if (!('queryHandlingScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['queryHandlingScore'] = 5;
        } else {
            $rootScope.overallScore['queryHandlingScore'] = 5;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.foodServ_definite_grey = true;
        $scope.foodServ_excellent_grey = false;
        $scope.foodServ_neutral_grey = false;
        $scope.foodServ_poor_grey = false;
        $scope.foodServ_vpoor_grey = false;

    }

    $scope.not_foodServ_definite = function() {

        window.queryHandlingScore = 0;
        $scope.feedback.queryHandlingScore = 0;
        if (!('queryHandlingScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['queryHandlingScore'] = 0;
        } else {
            $rootScope.overallScore['queryHandlingScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);
        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.foodServ_definite_grey = false;
        $scope.foodServ_excellent_grey = false;
        $scope.foodServ_neutral_grey = false;
        $scope.foodServ_poor_grey = false;
        $scope.foodServ_vpoor_grey = false;

    }

    $scope.foodServ_excellent = function() {

        window.queryHandlingScore = 4;
        $scope.feedback.queryHandlingScore = 4;
        if (!('queryHandlingScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['queryHandlingScore'] = 4;
        } else {
            $rootScope.overallScore['queryHandlingScore'] = 4;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.foodServ_definite_grey = false;
        $scope.foodServ_excellent_grey = true;
        $scope.foodServ_neutral_grey = false;
        $scope.foodServ_poor_grey = false;
        $scope.foodServ_vpoor_grey = false;

    }

    $scope.not_foodServ_excellent = function() {

        window.queryHandlingScore = 0;
        $scope.feedback.queryHandlingScore = 0;
        if (!('queryHandlingScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['queryHandlingScore'] = 0;
        } else {
            $rootScope.overallScore['queryHandlingScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);
        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.foodServ_definite_grey = false;
        $scope.foodServ_excellent_grey = false;
        $scope.foodServ_neutral_grey = false;
        $scope.foodServ_poor_grey = false;
        $scope.foodServ_vpoor_grey = false;

    }

    $scope.foodServ_neutral = function() {

        window.queryHandlingScore = 3;
        $scope.feedback.queryHandlingScore = 3;
        if (!('queryHandlingScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['queryHandlingScore'] = 3;
        } else {
            $rootScope.overallScore['queryHandlingScore'] = 3;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }


        $scope.foodServ_definite_grey = false;
        $scope.foodServ_excellent_grey = false;
        $scope.foodServ_neutral_grey = true;
        $scope.foodServ_poor_grey = false;
        $scope.foodServ_vpoor_grey = false;

    }

    $scope.not_foodServ_neutral = function() {

        window.queryHandlingScore = 0;
        $scope.feedback.queryHandlingScore = 0;
        if (!('queryHandlingScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['queryHandlingScore'] = 0;
        } else {
            $rootScope.overallScore['queryHandlingScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);
        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }


        $scope.foodServ_definite_grey = false;
        $scope.foodServ_excellent_grey = false;
        $scope.foodServ_neutral_grey = false;
        $scope.foodServ_poor_grey = false;
        $scope.foodServ_vpoor_grey = false;

    }

    $scope.foodServ_poor = function() {
		$scope.billingReview = true;
        window.queryHandlingScore = 2;
        $scope.feedback.queryHandlingScore = 2;
        if (!('queryHandlingScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['queryHandlingScore'] = 2;
        } else {
            $rootScope.overallScore['queryHandlingScore'] = 2;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.foodServ_definite_grey = false;
        $scope.foodServ_excellent_grey = false;
        $scope.foodServ_neutral_grey = false;
        $scope.foodServ_poor_grey = true;
        $scope.foodServ_vpoor_grey = false;

    }

    $scope.not_foodServ_poor = function() {

        window.queryHandlingScore = 0;
        $scope.feedback.queryHandlingScore = 0;
        if (!('queryHandlingScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['queryHandlingScore'] = 0;
        } else {
            $rootScope.overallScore['queryHandlingScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);
        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.foodServ_definite_grey = false;
        $scope.foodServ_excellent_grey = false;
        $scope.foodServ_neutral_grey = false;
        $scope.foodServ_poor_grey = false;
        $scope.foodServ_vpoor_grey = false;

    }

    $scope.foodServ_vpoor = function() {
		$scope.billingReview = true;
        window.queryHandlingScore = 1;
        $scope.feedback.queryHandlingScore = 1;
        if (!('queryHandlingScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['queryHandlingScore'] = 1;
        } else {
            $rootScope.overallScore['queryHandlingScore'] = 1;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.foodServ_definite_grey = false;
        $scope.foodServ_excellent_grey = false;
        $scope.foodServ_neutral_grey = false;
        $scope.foodServ_poor_grey = false;
        $scope.foodServ_vpoor_grey = true;

    }

    $scope.not_foodServ_vpoor = function() {

        window.queryHandlingScore = 0;
        $scope.feedback.queryHandlingScore = 0;
        if (!('queryHandlingScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['queryHandlingScore'] = 0;
        } else {
            $rootScope.overallScore['queryHandlingScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);
        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.foodServ_definite_grey = false;
        $scope.foodServ_excellent_grey = false;
        $scope.foodServ_neutral_grey = false;
        $scope.foodServ_poor_grey = false;
        $scope.foodServ_vpoor_grey = false;

    }

    $scope.roomReady_definite = function() {

        window.roomReadyScore = 5;
        $scope.feedback.roomReadyScore = 5;
        if (!('roomReadyScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['roomReadyScore'] = 5;
        } else {
            $rootScope.overallScore['roomReadyScore'] = 5;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.roomReady_definite_grey = true;
        $scope.roomReady_excellent_grey = false;
        $scope.roomReady_neutral_grey = false;
        $scope.roomReady_poor_grey = false;
        $scope.roomReady_vpoor_grey = false;

    }

    $scope.not_roomReady_definite = function() {

        window.roomReadyScore = 0;
        $scope.feedback.roomReadyScore = 0;
        if (!('roomReadyScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['roomReadyScore'] = 0;
        } else {
            $rootScope.overallScore['roomReadyScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);
        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.roomReady_definite_grey = false;
        $scope.roomReady_excellent_grey = false;
        $scope.roomReady_neutral_grey = false;
        $scope.roomReady_poor_grey = false;
        $scope.roomReady_vpoor_grey = false;

    }

    $scope.roomReady_excellent = function() {

        window.roomReadyScore = 4;
        $scope.feedback.roomReadyScore = 4;
        if (!('roomReadyScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['roomReadyScore'] = 4;
        } else {
            $rootScope.overallScore['roomReadyScore'] = 4;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.roomReady_definite_grey = false;
        $scope.roomReady_excellent_grey = true;
        $scope.roomReady_neutral_grey = false;
        $scope.roomReady_poor_grey = false;
        $scope.roomReady_vpoor_grey = false;

    }

    $scope.not_roomReady_excellent = function() {

        window.roomReadyScore = 0;
        $scope.feedback.roomReadyScore = 0;
        if (!('roomReadyScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['roomReadyScore'] = 0;
        } else {
            $rootScope.overallScore['roomReadyScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);
        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.roomReady_definite_grey = false;
        $scope.roomReady_excellent_grey = false;
        $scope.roomReady_neutral_grey = false;
        $scope.roomReady_poor_grey = false;
        $scope.roomReady_vpoor_grey = false;

    }

    $scope.roomReady_neutral = function() {

        window.roomReadyScore = 3;
        $scope.feedback.roomReadyScore = 3;
        if (!('roomReadyScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['roomReadyScore'] = 3;
        } else {
            $rootScope.overallScore['roomReadyScore'] = 3;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.roomReady_definite_grey = false;
        $scope.roomReady_excellent_grey = false;
        $scope.roomReady_neutral_grey = true;
        $scope.roomReady_poor_grey = false;
        $scope.roomReady_vpoor_grey = false;

    }

    $scope.not_roomReady_neutral = function() {

        window.roomReadyScore = 0;
        $scope.feedback.roomReadyScore = 0;
        if (!('roomReadyScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['roomReadyScore'] = 0;
        } else {
            $rootScope.overallScore['roomReadyScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);
        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.roomReady_definite_grey = false;
        $scope.roomReady_excellent_grey = false;
        $scope.roomReady_neutral_grey = false;
        $scope.roomReady_poor_grey = false;
        $scope.roomReady_vpoor_grey = false;

    }

    $scope.roomReady_poor = function() {
		$scope.inRoomReview = true;
        window.roomReadyScore = 2;
        $scope.feedback.roomReadyScore = 2;
        if (!('roomReadyScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['roomReadyScore'] = 2;
        } else {
            $rootScope.overallScore['roomReadyScore'] = 2;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.roomReady_definite_grey = false;
        $scope.roomReady_excellent_grey = false;
        $scope.roomReady_neutral_grey = false;
        $scope.roomReady_poor_grey = true;
        $scope.roomReady_vpoor_grey = false;

    }

    $scope.not_roomReady_poor = function() {

        window.roomReadyScore = 0;
        $scope.feedback.roomReadyScore = 0;
        if (!('roomReadyScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['roomReadyScore'] = 0;
        } else {
            $rootScope.overallScore['roomReadyScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);
        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.roomReady_definite_grey = false;
        $scope.roomReady_excellent_grey = false;
        $scope.roomReady_neutral_grey = false;
        $scope.roomReady_poor_grey = false;
        $scope.roomReady_vpoor_grey = false;

    }

    $scope.roomReady_vpoor = function() {
		$scope.inRoomReview = true;
        window.roomReadyScore = 1;
        $scope.feedback.roomReadyScore = 1;
        if (!('roomReadyScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['roomReadyScore'] = 1;
        } else {
            $rootScope.overallScore['roomReadyScore'] = 1;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.roomReady_definite_grey = false;
        $scope.roomReady_excellent_grey = false;
        $scope.roomReady_neutral_grey = false;
        $scope.roomReady_poor_grey = false;
        $scope.roomReady_vpoor_grey = true;

    }

    $scope.not_roomReady_vpoor = function() {
		$scope.inRoomReview = true;
        window.roomReadyScore = 0;
        $scope.feedback.roomReadyScore = 0;
        if (!('roomReadyScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['roomReadyScore'] = 0;
        } else {
            $rootScope.overallScore['roomReadyScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);
        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.roomReady_definite_grey = false;
        $scope.roomReady_excellent_grey = false;
        $scope.roomReady_neutral_grey = false;
        $scope.roomReady_poor_grey = false;
        $scope.roomReady_vpoor_grey = false;

    }

    $scope.servPrompt_definite = function() {
        window.servPromptScore = 5;
        $scope.feedback.servPromptScore = 5;
        if (!('servPromptScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['servPromptScore'] = 5;
        } else {
            $rootScope.overallScore['servPromptScore'] = 5;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.servPrompt_definite_grey = true;
        $scope.servPrompt_excellent_grey = false;
        $scope.servPrompt_neutral_grey = false;
        $scope.servPrompt_poor_grey = false;
        $scope.servPrompt_vpoor_grey = false;

    }

    $scope.not_servPrompt_definite = function() {
        window.servPromptScore = 0;
        $scope.feedback.servPromptScore = 0;
        if (!('servPromptScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['servPromptScore'] = 0;
        } else {
            $rootScope.overallScore['servPromptScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);
        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.servPrompt_definite_grey = false;
        $scope.servPrompt_excellent_grey = false;
        $scope.servPrompt_neutral_grey = false;
        $scope.servPrompt_poor_grey = false;
        $scope.servPrompt_vpoor_grey = false;

    }

    $scope.servPrompt_excellent = function() {
        window.servPromptScore = 4;
        $scope.feedback.servPromptScore = 4;
        if (!('servPromptScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['servPromptScore'] = 4;
        } else {
            $rootScope.overallScore['servPromptScore'] = 4;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }


        $scope.servPrompt_definite_grey = false;
        $scope.servPrompt_excellent_grey = true;
        $scope.servPrompt_neutral_grey = false;
        $scope.servPrompt_poor_grey = false;
        $scope.servPrompt_vpoor_grey = false;

    }

    $scope.not_servPrompt_excellent = function() {
        window.servPromptScore = 0;
        $scope.feedback.servPromptScore = 0;
        if (!('servPromptScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['servPromptScore'] = 0;
        } else {
            $rootScope.overallScore['servPromptScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);
        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }


        $scope.servPrompt_definite_grey = false;
        $scope.servPrompt_excellent_grey = false;
        $scope.servPrompt_neutral_grey = false;
        $scope.servPrompt_poor_grey = false;
        $scope.servPrompt_vpoor_grey = false;

    }

    $scope.servPrompt_neutral = function() {
        window.servPromptScore = 3;
        $scope.feedback.servPromptScore = 3;
        if (!('servPromptScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['servPromptScore'] = 3;
        } else {
            $rootScope.overallScore['servPromptScore'] = 3;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.servPrompt_definite_grey = false;
        $scope.servPrompt_excellent_grey = false;
        $scope.servPrompt_neutral_grey = true;
        $scope.servPrompt_poor_grey = false;
        $scope.servPrompt_vpoor_grey = false;

    }

    $scope.not_servPrompt_neutral = function() {
        window.servPromptScore = 0;
        $scope.feedback.servPromptScore = 0;
        if (!('servPromptScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['servPromptScore'] = 0;
        } else {
            $rootScope.overallScore['servPromptScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);
        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.servPrompt_definite_grey = false;
        $scope.servPrompt_excellent_grey = false;
        $scope.servPrompt_neutral_grey = false;
        $scope.servPrompt_poor_grey = false;
        $scope.servPrompt_vpoor_grey = false;

    }

    $scope.servPrompt_poor = function() {
        window.servPromptScore = 2;
        $scope.feedback.servPromptScore = 2;
        if (!('servPromptScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['servPromptScore'] = 2;
        } else {
            $rootScope.overallScore['servPromptScore'] = 2;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.servPrompt_definite_grey = false;
        $scope.servPrompt_excellent_grey = false;
        $scope.servPrompt_neutral_grey = false;
        $scope.servPrompt_poor_grey = true;
        $scope.servPrompt_vpoor_grey = false;

    }


    $scope.not_servPrompt_poor = function() {
        window.servPromptScore = 0;
        $scope.feedback.servPromptScore = 0;
        if (!('servPromptScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['servPromptScore'] = 0;
        } else {
            $rootScope.overallScore['servPromptScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);
        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.servPrompt_definite_grey = false;
        $scope.servPrompt_excellent_grey = false;
        $scope.servPrompt_neutral_grey = false;
        $scope.servPrompt_poor_grey = false;
        $scope.servPrompt_vpoor_grey = false;

    }

    $scope.servPrompt_vpoor = function() {
        window.servPromptScore = 1;
        $scope.feedback.servPromptScore = 1;
        if (!('servPromptScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['servPromptScore'] = 1;
        } else {
            $rootScope.overallScore['servPromptScore'] = 1;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.servPrompt_definite_grey = false;
        $scope.servPrompt_excellent_grey = false;
        $scope.servPrompt_neutral_grey = false;
        $scope.servPrompt_poor_grey = false;
        $scope.servPrompt_vpoor_grey = true;

    }

    $scope.not_servPrompt_vpoor = function() {
        window.servPromptScore = 0;
        $scope.feedback.servPromptScore = 0;
        if (!('servPromptScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['servPromptScore'] = 0;
        } else {
            $rootScope.overallScore['servPromptScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);
        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.servPrompt_definite_grey = false;
        $scope.servPrompt_excellent_grey = false;
        $scope.servPrompt_neutral_grey = false;
        $scope.servPrompt_poor_grey = false;
        $scope.servPrompt_vpoor_grey = false;

    }

    $scope.coordinator_definite = function() {

        window.coordinatorScore = 5;
        $scope.feedback.coordinatorScore = 5;
        if (!('coordinatorScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['coordinatorScore'] = 5;
        } else {
            $rootScope.overallScore['coordinatorScore'] = 5;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.coordinator_definite_grey = true;
        $scope.coordinator_excellent_grey = false;
        $scope.coordinator_neutral_grey = false;
        $scope.coordinator_poor_grey = false;
        $scope.coordinator_vpoor_grey = false;


    }

    $scope.not_coordinator_definite = function() {

        window.coordinatorScore = 0;
        $scope.feedback.coordinatorScore = 0;
        if (!('coordinatorScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['coordinatorScore'] = 0;
        } else {
            $rootScope.overallScore['coordinatorScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);
        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.coordinator_definite_grey = false;
        $scope.coordinator_excellent_grey = false;
        $scope.coordinator_neutral_grey = false;
        $scope.coordinator_poor_grey = false;
        $scope.coordinator_vpoor_grey = false;


    }

    $scope.coordinator_excellent = function() {

        window.coordinatorScore = 4;
        $scope.feedback.coordinatorScore = 4;
        if (!('coordinatorScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['coordinatorScore'] = 4;
        } else {
            $rootScope.overallScore['coordinatorScore'] = 4;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.coordinator_definite_grey = false;
        $scope.coordinator_excellent_grey = true;
        $scope.coordinator_neutral_grey = false;
        $scope.coordinator_poor_grey = false;
        $scope.coordinator_vpoor_grey = false;

    }

    $scope.not_coordinator_excellent = function() {

        window.coordinatorScore = 0;
        $scope.feedback.coordinatorScore = 0;
        if (!('coordinatorScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['coordinatorScore'] = 0;
        } else {
            $rootScope.overallScore['coordinatorScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);
        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.coordinator_definite_grey = false;
        $scope.coordinator_excellent_grey = false;
        $scope.coordinator_neutral_grey = false;
        $scope.coordinator_poor_grey = false;
        $scope.coordinator_vpoor_grey = false;

    }

    $scope.coordinator_neutral = function() {

        window.coordinatorScore = 3;
        $scope.feedback.coordinatorScore = 3;
        if (!('coordinatorScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['coordinatorScore'] = 3;
        } else {
            $rootScope.overallScore['coordinatorScore'] = 3;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.coordinator_definite_grey = false;
        $scope.coordinator_excellent_grey = false;
        $scope.coordinator_neutral_grey = true;
        $scope.coordinator_poor_grey = false;
        $scope.coordinator_vpoor_grey = false;

    }

    $scope.not_coordinator_neutral = function() {

        window.coordinatorScore = 0;
        $scope.feedback.coordinatorScore = 0;
        if (!('coordinatorScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['coordinatorScore'] = 0;
        } else {
            $rootScope.overallScore['coordinatorScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);
        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.coordinator_definite_grey = false;
        $scope.coordinator_excellent_grey = false;
        $scope.coordinator_neutral_grey = false;
        $scope.coordinator_poor_grey = false;
        $scope.coordinator_vpoor_grey = false;

    }

    $scope.coordinator_poor = function() {
		$scope.patientCareReview = true;
        window.coordinatorScore = 2;
        $scope.feedback.coordinatorScore = 2;
        if (!('coordinatorScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['coordinatorScore'] = 2;
        } else {
            $rootScope.overallScore['coordinatorScore'] = 2;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.coordinator_definite_grey = false;
        $scope.coordinator_excellent_grey = false;
        $scope.coordinator_neutral_grey = false;
        $scope.coordinator_poor_grey = true;
        $scope.coordinator_vpoor_grey = false;

    }

    $scope.not_coordinator_poor = function() {

        window.coordinatorScore = 0;
        $scope.feedback.coordinatorScore = 0;
        if (!('coordinatorScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['coordinatorScore'] = 0;
        } else {
            $rootScope.overallScore['coordinatorScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);
        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.coordinator_definite_grey = false;
        $scope.coordinator_excellent_grey = false;
        $scope.coordinator_neutral_grey = false;
        $scope.coordinator_poor_grey = false;
        $scope.coordinator_vpoor_grey = false;

    }

    $scope.coordinator_vpoor = function() {
		$scope.patientCareReview = true;
        window.coordinatorScore = 1;
        $scope.feedback.coordinatorScore = 1;
        if (!('coordinatorScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['coordinatorScore'] = 1;
        } else {
            $rootScope.overallScore['coordinatorScore'] = 1;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.coordinator_definite_grey = false;
        $scope.coordinator_excellent_grey = false;
        $scope.coordinator_neutral_grey = false;
        $scope.coordinator_poor_grey = false;
        $scope.coordinator_vpoor_grey = true;

    }

    $scope.not_coordinator_vpoor = function() {

        window.coordinatorScore = 0;
        $scope.feedback.coordinatorScore = 0;
        if (!('coordinatorScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['coordinatorScore'] = 0;
        } else {
            $rootScope.overallScore['coordinatorScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);
        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.coordinator_definite_grey = false;
        $scope.coordinator_excellent_grey = false;
        $scope.coordinator_neutral_grey = false;
        $scope.coordinator_poor_grey = false;
        $scope.coordinator_vpoor_grey = false;

    }

    $scope.dailyCleaning_definite = function() {

        window.dailyCleaningScore = 5;
        $scope.feedback.dailyCleaningScore = 5;
        if (!('dailyCleaningScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['dailyCleaningScore'] = 5;
        } else {
            $rootScope.overallScore['dailyCleaningScore'] = 5;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.dailyCleaning_definite_grey = true;
        $scope.dailyCleaning_excellent_grey = false;
        $scope.dailyCleaning_neutral_grey = false;
        $scope.dailyCleaning_poor_grey = false;
        $scope.dailyCleaning_vpoor_grey = false;

    }
    $scope.not_dailyCleaning_definite = function() {

        window.dailyCleaningScore = 0;
        $scope.feedback.dailyCleaningScore = 0;
        if (!('dailyCleaningScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['dailyCleaningScore'] = 0;
        } else {
            $rootScope.overallScore['dailyCleaningScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.dailyCleaning_definite_grey = false;
        $scope.dailyCleaning_excellent_grey = false;
        $scope.dailyCleaning_neutral_grey = false;
        $scope.dailyCleaning_poor_grey = false;
        $scope.dailyCleaning_vpoor_grey = false;

    }

    $scope.dailyCleaning_excellent = function() {

        window.dailyCleaningScore = 4;
        $scope.feedback.dailyCleaningScore = 4;
        if (!('dailyCleaningScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['dailyCleaningScore'] = 4;
        } else {
            $rootScope.overallScore['dailyCleaningScore'] = 4;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.dailyCleaning_definite_grey = false;
        $scope.dailyCleaning_excellent_grey = true;
        $scope.dailyCleaning_neutral_grey = false;
        $scope.cdailyCleaning_poor_grey = false;
        $scope.dailyCleaning_vpoor_grey = false;

    }
  

    $scope.recommend2_definite = function() {
		$scope.recommendations2Review = false;
        window.recommend2Score = 5;
        $scope.feedback.recommend2Score = 5;


        
        $scope.recommend2_definite_grey = true;
        $scope.recommend2_excellent_grey = false;
        $scope.recommend2_neutral_grey = false;
        $scope.recommend2_poor_grey = false;
        $scope.recommend2_vpoor_grey = false;

    }
	$scope.not_recommend2_definite = function() {
		$scope.recommendations2Review = false;
        window.recommend2Score = 0;
        $scope.feedback.recommend2Score = 0;


        
        $scope.recommend2_definite_grey = false;
        $scope.recommend2_excellent_grey = false;
        $scope.recommend2_neutral_grey = false;
        $scope.recommend2_poor_grey = false;
        $scope.recommend2_vpoor_grey = false;

    }
    $scope.recommend2_excellent = function() {
		$scope.recommendations2Review = false;
        window.recommend2Score = 4;
        $scope.feedback.recommend2Score = 4;


        
        $scope.recommend2_definite_grey = false;
        $scope.recommend2_excellent_grey = true;
        $scope.recommend2_neutral_grey = false;
        $scope.recommend2_poor_grey = false;
        $scope.recommend2_vpoor_grey = false;

    }
	$scope.not_recommend2_excellent = function() {
		$scope.recommendations2Review = false;
        window.recommend2Score = 0;
        $scope.feedback.recommend2Score = 0;


        
        $scope.recommend2_definite_grey = false;
        $scope.recommend2_excellent_grey = false;
        $scope.recommend2_neutral_grey = false;
        $scope.recommend2_poor_grey = false;
        $scope.recommend2_vpoor_grey = false;

    }
    $scope.recommend2_neutral = function() {
		$scope.recommendations2Review = false;
        window.recommend2Score = 3;
        $scope.feedback.recommend2Score = 3;

		$scope.recommend2_definite_grey = false;
        $scope.recommend2_excellent_grey = false;
        $scope.recommend2_neutral_grey = true;
        $scope.recommend2_poor_grey = false;
        $scope.recommend2_vpoor_grey = false;
       

    }
	$scope.not_recommend2_neutral = function() {
		$scope.recommendations2Review = false;
        window.recommend2Score = 0;
        $scope.feedback.recommend2Score = 0;

		$scope.recommend2_definite_grey = false;
        $scope.recommend2_excellent_grey = false;
        $scope.recommend2_neutral_grey = false;
        $scope.recommend2_poor_grey = false;
        $scope.recommend2_vpoor_grey = false;
       

    }
    $scope.recommend2_poor = function() {
		$scope.recommendations2Review = true;
        window.recommend2Score = 2;
        $scope.feedback.recommend2Score = 2;


        

        $scope.recommend2_definite_grey = false;
        $scope.recommend2_excellent_grey = false;
        $scope.recommend2_neutral_grey = false;
        $scope.recommend2_poor_grey = true;
        $scope.recommend2_vpoor_grey = false;

    }
	
	$scope.not_recommend2_poor = function() {
		$scope.recommendations2Review = false;
        window.recommend2Score = 0;
        $scope.feedback.recommend2Score = 0;


        

        $scope.recommend2_definite_grey = false;
        $scope.recommend2_excellent_grey = false;
        $scope.recommend2_neutral_grey = false;
        $scope.recommend2_poor_grey = false;
        $scope.recommend2_vpoor_grey = false;

    }
    $scope.recommend2_vpoor = function() {
		$scope.recommendations2Review = true;
        window.recommend2Score = 1;
        $scope.feedback.recommend2Score = 1;


        

        $scope.recommend2_definite_grey = false;
        $scope.recommend2_excellent_grey = false;
        $scope.recommend2_neutral_grey = false;
        $scope.recommend2_poor_grey = false;
        $scope.recommend2_vpoor_grey = true;

    }
	
	$scope.not_recommend2_vpoor = function() {
		$scope.recommendations2Review = false;
        window.recommend2Score = 0;
        $scope.feedback.recommend2Score = 0;


        

        $scope.recommend2_definite_grey = false;
        $scope.recommend2_excellent_grey = false;
        $scope.recommend2_neutral_grey = false;
        $scope.recommend2_poor_grey = false;
        $scope.recommend2_vpoor_grey = false;

    }




    $scope.consultant_definite = function() {
		
					
        window.admissionProcessScore = 5;
        $scope.feedback.admissionProcessScore = 5;
        if (!('admissionProcessScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['admissionProcessScore'] = 5;
        } else {
            $rootScope.overallScore['admissionProcessScore'] = 5;
        }
        console.log($rootScope.overallScore);
        $scope.overallSum($rootScope.overallScore);
        console.log("overall:" + window.overallSumScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.prompt_definite_grey = true;
        $scope.prompt_excellent_grey = false;
        $scope.prompt_neutral_grey = false;
        $scope.prompt_poor_grey = false;
        $scope.prompt_vpoor_grey = false;
		if(($scope.feedback.admissionProcessScore == 1 || $scope.feedback.admissionProcessScore == 2) || ($scope.feedback.admissionStaffScore == 1 || $scope.feedback.admissionStaffScore == 2)){
			$scope.admissionReview = true;
		}else{
			$scope.admissionReview = false;
		}
    }

    $scope.not_consultant_definite = function() {
		$scope.admissionReview = false;
        window.admissionProcessScore = 0;
        $scope.feedback.admissionProcessScore = 0;
        if (!('admissionProcessScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['admissionProcessScore'] = 0;
        } else {
            $rootScope.overallScore['admissionProcessScore'] = 0;
        }

        console.log($rootScope.overallScore);
        $scope.overallSum($rootScope.overallScore);
        console.log("overall:" + window.overallSumScore);
        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.prompt_definite_grey = false;
        $scope.prompt_excellent_grey = false;
        $scope.prompt_neutral_grey = false;
        $scope.prompt_poor_grey = false;
        $scope.prompt_vpoor_grey = false;

    }

    $scope.consultant_excellent = function() {
		
        window.admissionProcessScore = 4;
        $scope.feedback.admissionProcessScore = 4;
        if (('admissionProcessScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['admissionProcessScore'] = 4;
        } else {
            $rootScope.overallScore['admissionProcessScore'] = 4;
        }
        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.prompt_definite_grey = false;
        $scope.prompt_excellent_grey = true;
        $scope.prompt_neutral_grey = false;
        $scope.prompt_poor_grey = false;
        $scope.prompt_vpoor_grey = false;
		if(($scope.feedback.admissionProcessScore == 1 || $scope.feedback.admissionProcessScore == 2) || ($scope.feedback.admissionStaffScore == 1 || $scope.feedback.admissionStaffScore == 2)){
			$scope.admissionReview = true;
		}else{
			$scope.admissionReview = false;
		}
    }
    $scope.not_consultant_excellent = function() {
		$scope.admissionReview = false;
        window.admissionProcessScore = 0;
        $scope.feedback.admissionProcessScore = 0;
        if (('admissionProcessScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['admissionProcessScore'] = 0;
        } else {
            $rootScope.overallScore['admissionProcessScore'] = 0;
        }
        $scope.overallSum($rootScope.overallScore);
        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.prompt_definite_grey = false;
        $scope.prompt_excellent_grey = false;
        $scope.prompt_neutral_grey = false;
        $scope.prompt_poor_grey = false;
        $scope.prompt_vpoor_grey = false;

    }

    $scope.consultant_neutral = function() {
		
        window.admissionProcessScore = 3;
        $scope.feedback.admissionProcessScore = 3;
        if (!('admissionProcessScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['admissionProcessScore'] = 3;
        } else {
            $rootScope.overallScore['admissionProcessScore'] = 3;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }


        $scope.prompt_definite_grey = false;
        $scope.prompt_excellent_grey = false;
        $scope.prompt_neutral_grey = true;
        $scope.prompt_poor_grey = false;
        $scope.prompt_vpoor_grey = false;
		if(($scope.feedback.admissionProcessScore == 1 || $scope.feedback.admissionProcessScore == 2) || ($scope.feedback.admissionStaffScore == 1 || $scope.feedback.admissionStaffScore == 2)){
			$scope.admissionReview = true;
		}else{
			$scope.admissionReview = false;
		}
    }
    $scope.not_consultant_neutral = function() {
		
        window.admissionProcessScore = 0;
        $scope.feedback.admissionProcessScore = 0;
        if (!('admissionProcessScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['admissionProcessScore'] = 0;
        } else {
            $rootScope.overallScore['admissionProcessScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);
        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }


        $scope.prompt_definite_grey = false;
        $scope.prompt_excellent_grey = false;
        $scope.prompt_neutral_grey = false;
        $scope.prompt_poor_grey = false;
        $scope.prompt_vpoor_grey = false;
		if(($scope.feedback.admissionProcessScore == 1 || $scope.feedback.admissionProcessScore == 2) || ($scope.feedback.admissionStaffScore == 1 || $scope.feedback.admissionStaffScore == 2)){
			$scope.admissionReview = true;
		}else{
			$scope.admissionReview = false;
		}
    }

    $scope.consultant_poor = function() {
		
		
        window.admissionProcessScore = 2;
        $scope.feedback.admissionProcessScore = 2;
        if (!('admissionProcessScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['admissionProcessScore'] = 2;
        } else {
            $rootScope.overallScore['admissionProcessScore'] = 2;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.prompt_definite_grey = false;
        $scope.prompt_excellent_grey = false;
        $scope.prompt_neutral_grey = false;
        $scope.prompt_poor_grey = true;
        $scope.prompt_vpoor_grey = false;
		if(($scope.feedback.admissionProcessScore == 1 || $scope.feedback.admissionProcessScore == 2) || ($scope.feedback.admissionStaffScore == 1 || $scope.feedback.admissionStaffScore == 2)){
			$scope.admissionReview = true;
		}else{
			$scope.admissionReview = false;
		}
    }
    $scope.not_consultant_poor = function() {
		
        window.admissionProcessScore = 0;
        $scope.feedback.admissionProcessScore = 0;
        if (!('admissionProcessScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['admissionProcessScore'] = 0;
        } else {
            $rootScope.overallScore['admissionProcessScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);
        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.prompt_definite_grey = false;
        $scope.prompt_excellent_grey = false;
        $scope.prompt_neutral_grey = false;
        $scope.prompt_poor_grey = false;
        $scope.prompt_vpoor_grey = false;
		if(($scope.feedback.admissionProcessScore == 1 || $scope.feedback.admissionProcessScore == 2) || ($scope.feedback.admissionStaffScore == 1 || $scope.feedback.admissionStaffScore == 2)){
			$scope.admissionReview = true;
		}else{
			$scope.admissionReview = false;
		}
    }


    $scope.consultant_vpoor = function() {
		
        window.admissionProcessScore = 1;
        $scope.feedback.admissionProcessScore = 1;
        if (!('admissionProcessScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['admissionProcessScore'] = 1;
        } else {
            $rootScope.overallScore['admissionProcessScore'] = 1;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.prompt_definite_grey = false;
        $scope.prompt_excellent_grey = false;
        $scope.prompt_neutral_grey = false;
        $scope.prompt_poor_grey = false;
        $scope.prompt_vpoor_grey = true;
		if(($scope.feedback.admissionProcessScore == 1 || $scope.feedback.admissionProcessScore == 2) || ($scope.feedback.admissionStaffScore == 1 || $scope.feedback.admissionStaffScore == 2)){
			$scope.admissionReview = true;
		}else{
			$scope.admissionReview = false;
		}
    }
    $scope.not_consultant_vpoor = function() {
		
        window.admissionProcessScore = 0;
        $scope.feedback.admissionProcessScore = 0;
        if (!('admissionProcessScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['admissionProcessScore'] = 0;
        } else {
            $rootScope.overallScore['admissionProcessScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);
        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.prompt_definite_grey = false;
        $scope.prompt_excellent_grey = false;
        $scope.prompt_neutral_grey = false;
        $scope.prompt_poor_grey = false;
        $scope.prompt_vpoor_grey = false;
		if(($scope.feedback.admissionProcessScore == 1 || $scope.feedback.admissionProcessScore == 2) || ($scope.feedback.admissionStaffScore == 1 || $scope.feedback.admissionStaffScore == 2)){
			$scope.admissionReview = true;
		}else{
			$scope.admissionReview = false;
		}
    }

    $scope.dutydoc_definite = function() {
		
        window.admissionStaffScore = 5;
        $scope.feedback.admissionStaffScore = 5;

        if (!('admissionStaffScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['admissionStaffScore'] = 5;
        } else {
            $rootScope.overallScore['admissionStaffScore'] = 5;
        }

        console.log($rootScope.overallScore);
        $scope.overallSum($rootScope.overallScore);


        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.consultant_definite_grey = true;
        $scope.consultant_excellent_grey = false;
        $scope.consultant_neutral_grey = false;
        $scope.consultant_poor_grey = false;
        $scope.consultant_vpoor_grey = false;
		if(($scope.feedback.admissionProcessScore == 1 || $scope.feedback.admissionProcessScore == 2) || ($scope.feedback.admissionStaffScore == 1 || $scope.feedback.admissionStaffScore == 2)){
			$scope.admissionReview = true;
		}else{
			$scope.admissionReview = false;
		}
    }

    $scope.not_dutydoc_definite = function() {
		
        window.admissionStaffScore = 0;
        $scope.feedback.admissionStaffScore = 0;

        if (!('admissionStaffScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['admissionStaffScore'] = 0;
        } else {
            $rootScope.overallScore['admissionStaffScore'] = 0;
        }

        console.log($rootScope.overallScore);
        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.consultant_definite_grey = false;
        $scope.consultant_excellent_grey = false;
        $scope.consultant_neutral_grey = false;
        $scope.consultant_poor_grey = false;
        $scope.consultant_vpoor_grey = false;
		if(($scope.feedback.admissionProcessScore == 1 || $scope.feedback.admissionProcessScore == 2) || ($scope.feedback.admissionStaffScore == 1 || $scope.feedback.admissionStaffScore == 2)){
			$scope.admissionReview = true;
		}else{
			$scope.admissionReview = false;
		}
    }


    $scope.dutydoc_excellent = function() {
		
        window.admissionStaffScore = 4;
        $scope.feedback.admissionStaffScore = 4;
        if (!('admissionStaffScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['admissionStaffScore'] = 4;
        } else {
            $rootScope.overallScore['admissionStaffScore'] = 4;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.consultant_definite_grey = false;
        $scope.consultant_excellent_grey = true;
        $scope.consultant_neutral_grey = false;
        $scope.consultant_poor_grey = false;
        $scope.consultant_vpoor_grey = false;
		if(($scope.feedback.admissionProcessScore == 1 || $scope.feedback.admissionProcessScore == 2) || ($scope.feedback.admissionStaffScore == 1 || $scope.feedback.admissionStaffScore == 2)){
			$scope.admissionReview = true;
		}else{
			$scope.admissionReview = false;
		}
    }

    $scope.not_dutydoc_excellent = function() {
		
        window.admissionStaffScore = 0;
        $scope.feedback.admissionStaffScore = 0;
        if (!('admissionStaffScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['admissionStaffScore'] = 0;
        } else {
            $rootScope.overallScore['admissionStaffScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.consultant_definite_grey = false;
        $scope.consultant_excellent_grey = false;
        $scope.consultant_neutral_grey = false;
        $scope.consultant_poor_grey = false;
        $scope.consultant_vpoor_grey = false;
		if(($scope.feedback.admissionProcessScore == 1 || $scope.feedback.admissionProcessScore == 2) || ($scope.feedback.admissionStaffScore == 1 || $scope.feedback.admissionStaffScore == 2)){
			$scope.admissionReview = true;
		}else{
			$scope.admissionReview = false;
		}
    }

    $scope.dutydoc_neutral = function() {
		
        window.admissionStaffScore = 3;
        $scope.feedback.admissionStaffScore = 3;
        if (!('admissionStaffScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['admissionStaffScore'] = 3;
        } else {
            $rootScope.overallScore['admissionStaffScore'] = 3;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.consultant_definite_grey = false;
        $scope.consultant_excellent_grey = false;
        $scope.consultant_neutral_grey = true;
        $scope.consultant_poor_grey = false;
        $scope.consultant_vpoor_grey = false;
		if(($scope.feedback.admissionProcessScore == 1 || $scope.feedback.admissionProcessScore == 2) || ($scope.feedback.admissionStaffScore == 1 || $scope.feedback.admissionStaffScore == 2)){
			$scope.admissionReview = true;
		}else{
			$scope.admissionReview = false;
		}
    }

    $scope.not_dutydoc_neutral = function() {
		
        window.admissionStaffScore = 0;
        $scope.feedback.admissionStaffScore = 0;
        if (!('admissionStaffScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['admissionStaffScore'] = 0;
        } else {
            $rootScope.overallScore['admissionStaffScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.consultant_definite_grey = false;
        $scope.consultant_excellent_grey = false;
        $scope.consultant_neutral_grey = false;
        $scope.consultant_poor_grey = false;
        $scope.consultant_vpoor_grey = false;
		if(($scope.feedback.admissionProcessScore == 1 || $scope.feedback.admissionProcessScore == 2) || ($scope.feedback.admissionStaffScore == 1 || $scope.feedback.admissionStaffScore == 2)){
			$scope.admissionReview = true;
		}else{
			$scope.admissionReview = false;
		}
    }

    $scope.dutydoc_poor = function() {
		$scope.admissionReview = true;
        window.admissionStaffScore = 2;
        $scope.feedback.admissionStaffScore = 2;
        if (!('admissionStaffScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['admissionStaffScore'] = 2;
        } else {
            $rootScope.overallScore['admissionStaffScore'] = 2;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }


        $scope.consultant_definite_grey = false;
        $scope.consultant_excellent_grey = false;
        $scope.consultant_neutral_grey = false;
        $scope.consultant_poor_grey = true;
        $scope.consultant_vpoor_grey = false;

    }
    $scope.not_dutydoc_poor = function() {
		
        window.admissionStaffScore = 0;
        $scope.feedback.admissionStaffScore = 0;
        if (!('admissionStaffScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['admissionStaffScore'] = 0;
        } else {
            $rootScope.overallScore['admissionStaffScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }


        $scope.consultant_definite_grey = false;
        $scope.consultant_excellent_grey = false;
        $scope.consultant_neutral_grey = false;
        $scope.consultant_poor_grey = false;
        $scope.consultant_vpoor_grey = false;
		if(($scope.feedback.admissionProcessScore == 1 || $scope.feedback.admissionProcessScore == 2) || ($scope.feedback.admissionStaffScore == 1 || $scope.feedback.admissionStaffScore == 2)){
			$scope.admissionReview = true;
		}else{
			$scope.admissionReview = false;
		}

    }

    $scope.dutydoc_vpoor = function() {
		
        window.admissionStaffScore = 1;
        $scope.feedback.admissionStaffScore = 1;

        if (!('admissionStaffScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['admissionStaffScore'] = 1;
        } else {
            $rootScope.overallScore['admissionStaffScore'] = 1;
        }


        $scope.overallSum($rootScope.overallScore);


        if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.consultant_definite_grey = false;
        $scope.consultant_excellent_grey = false;
        $scope.consultant_neutral_grey = false;
        $scope.consultant_poor_grey = false;
        $scope.consultant_vpoor_grey = true;
		if(($scope.feedback.admissionProcessScore == 1 || $scope.feedback.admissionProcessScore == 2) || ($scope.feedback.admissionStaffScore == 1 || $scope.feedback.admissionStaffScore == 2)){
			$scope.admissionReview = true;
		}else{
			$scope.admissionReview = false;
		}

    }

    $scope.not_dutydoc_vpoor = function() {
		
        window.admissionStaffScore = 0;
        $scope.feedback.admissionStaffScore = 0;

        if (!('admissionStaffScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['admissionStaffScore'] = 0;
        } else {
            $rootScope.overallScore['admissionStaffScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);

        if (window.overallSumScore == 0) {
            $scope.feedback.overallScore = 0;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 1) {
            $scope.feedback.overallScore = 1;
            $scope.overall_vpoor_grey = true;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 2) {
            $scope.feedback.overallScore = 2;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = true;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 3) {
            $scope.feedback.overallScore = 3;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = true;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 4) {
            $scope.feedback.overallScore = 4;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = true;
            $scope.overall_definite_grey = false;
        } else if (window.overallSumScore == 5) {
            $scope.feedback.overallScore = 5;
            $scope.overall_vpoor_grey = false;
            $scope.overall_poor_grey = false;
            $scope.overall_neutral_grey = false;
            $scope.overall_excellent_grey = false;
            $scope.overall_definite_grey = true;
        }

        $scope.consultant_definite_grey = false;
        $scope.consultant_excellent_grey = false;
        $scope.consultant_neutral_grey = false;
        $scope.consultant_poor_grey = false;
        $scope.consultant_vpoor_grey = false;
		if(($scope.feedback.admissionProcessScore == 1 || $scope.feedback.admissionProcessScore == 2) || ($scope.feedback.admissionStaffScore == 1 || $scope.feedback.admissionStaffScore == 2)){
			$scope.admissionReview = true;
		}else{
			$scope.admissionReview = false;
		}

    }

    $scope.overallSum = function(obj) {

        var sum = 0,
            length = 0;
        for (var el in obj) {
            if (obj.hasOwnProperty(el)) {
                sum += parseFloat(obj[el]);
                length++;
            }
        }

        

        window.overallSumScore = sum / (length);
        window.overallSumScore = Math.round(window.overallSumScore);
		$scope.feedback.overallScore = window.overallSumScore;
		


    }

    $scope.selfClick = function() {


        $scope.selfValue = true;
        $scope.attendantValue = false;

    }

    $scope.attendantClick = function() {


        $scope.attendantValue = true;
        $scope.selfValue = false;

    }
	//$scope.feedback.comment = [];
	$scope.setthevaluefeedback = function(v,value){
		//$scope.feedback.comment[v] = value;
		console.log($scope.feedback);
	}
	
	$scope.recommend1_definite_grey = -1;
	$scope.savefeedback = function() {
		if ($scope.recommend1_definite_grey == 0 || $scope.recommend1_definite_grey > 0) {
				console.log('ok');
        }else{
			alert('Please select recommendations');
				return false;
		}
		/*if($scope.attendantValue == true){
			if($scope.feedback.relationshipText == '' || $scope.feedback.relationshipText == undefined){
				alert("Please provide relation with Attendant")
				return false
			}
		}*/
        
            
				$rootScope.loader = true;
                $scope.feedback.patientType = "In-Patient";
				
				$scope.feedback.administratorId = $rootScope.adminId;
				$scope.feedback.wardid = $rootScope.wardid;
				$scope.feedback.recommend1Score = $scope.recommend1_definite_grey/2;
                $http.post($rootScope.baseurl_main + '/savepatientfeedback.php?patient_id=' + $rootScope.patientid + '&administratorId=' + $rootScope.adminId, $scope.feedback).then(function(responsedata) {
                   if(responsedata.status = "success"){
							$rootScope.loader = false;
                        // navigator.showToast('Patient Feedback Submitted Successfully');
                        $location.path('/thankyou');
						}
						else{
							alert("Feeback already submitted for this patient!!")
						}
                        

                },function myError(response) {
						$rootScope.loader = false;
						var dataset = [];
						if (localStorage.getItem("feedbackstore")) {
							dataset = JSON.parse(localStorage.getItem("feedbackstore"));
						}
						
						dataset.push($scope.feedback);
						localStorage.setItem("feedbackstore", JSON.stringify(dataset));
						if (localStorage.getItem("feedbackstore")) {
							dataset = JSON.parse(localStorage.getItem("feedbackstore"));
							$rootScope.feedbackstored = dataset.length;
							
						}	
//						alert("Feeback stored in device please sink when connect to internet!!")
						$location.path('/thankyou');
					}
				);
            

        }
		
		
    /*$scope.savefeedback = function() {

        if (($scope.selfValue == false) && ($scope.attendantValue == false)) {
            alert("Please select one option!!")
        } else {
            if ($scope.attendantValue == true) {
                if ($scope.feedback.relationshipText == undefined) {
                    alert("Please select one value!!")
                } else {
					$rootScope.loader = true;
                    $scope.feedback.patientType = "In-Patient";
                    $http.post($rootScope.baseurl_main + '/savepatientfeedback.php?patient_id=' + $rootScope.patientid + '&administratorId=' + $rootScope.adminId, $scope.feedback).then(function(responsedata) {
						if(responsedata.status = "success"){
							$rootScope.loader = false;
                       
						
						if(window.overallSumScore >= 3){
							$location.path('/googleLink');
						}
						else{
			                $location.path('/thankyou');
						}
						}
						else{
							alert("Feedback already submitted for this patient!!")
						}
                        

                    });


                }
            } else {
				$rootScope.loader = true;
                $scope.feedback.patientType = "In-Patient";
                $http.post($rootScope.baseurl_main + '/savepatientfeedback.php?patient_id=' + $rootScope.patientid + '&administratorId=' + $rootScope.adminId, $scope.feedback).then(function(responsedata) {
                   if(responsedata.status = "success"){
							$rootScope.loader = false;
                        // navigator.showToast('Patient Feedback Submitted Successfully');
                        if(window.overallSumScore >= 3){
							$location.path('/thankyou');
						}
						else{
			                $location.path('/thankyou');
						}
						}
						else{
							alert("Feedback already submitted for this patient!!")
						}
                        

                });
            }

        }




    }*/

	
		

    $scope.tab1 = true;
    $scope.tab2 = false;
    $scope.tab3 = false;
    $scope.tab4 = false;
    $scope.tab5 = false;
    $scope.tab6 = false;
    $scope.tab7 = false;
    $scope.tab8 = false;
    $scope.tab9 = false;
    $scope.tab10 = false;
    $scope.tab11 = false;
    $scope.tab12 = false;
    $scope.tab13 = false;
    $scope.tab14 = false;
    $scope.tab15 = false;
    $scope.tab16 = false;
	
    $scope.animate = function() {

        $('div.tab').each(function() {
            $(this).hide(200, function() {
                $(this).show(700);
            });
        });
    }
    $scope.next1 = function() {
        
        if ($scope.feedback.name == '' || $scope.feedback.name == undefined) {
            alert('Please enter valid Patient Name');
			return false;
        }
        $scope.feedback.patientid = $scope.feedback.patientid.toString();
        
		if ($scope.feedback.patientid == '' || $scope.feedback.patientid == undefined || $scope.feedback.patientid == "NaN" ) {
            $scope.feedback.patientid = '';
            alert('Please enter valid Patient ID');
            
			return false;
        }
		//alert($scope.feedback.ward);
		if ($scope.feedback.ward == '' ||  $scope.feedback.ward == undefined) {
            alert('Please select Ward');
			return false;
        }
        if ($scope.feedback.bedno == '' ||  $scope.feedback.bedno == undefined) {
            alert('Please enter valid Bed Number');
			return false;
        }
		if(isNaN($scope.feedback.contactnumber) || $scope.feedback.contactnumber == null){
			$scope.tab1 = false;
            $scope.tab2 = true;
			 $(window).scrollTop(0);
			 return true;
		}
		if ($scope.feedback.contactnumber < 1111111111 || $scope.feedback.contactnumber > 9999999999 ) {
            alert('Please enter valid Mobile Number');
			return false;
        }else{

			
            $scope.tab1 = false;
            $scope.tab2 = true;
			 $(window).scrollTop(0);

        }

    }

    $scope.next2 = function() {
		 $(window).scrollTop(0);
        $scope.tab2 = false;
        $scope.tab3 = true;

    }
    $scope.prev1 = function() {
		 $(window).scrollTop(0);
        $scope.tab1 = true;
        $scope.tab2 = false;

    }
    $scope.next3 = function() {
		$(window).scrollTop(0);
        $scope.tab3 = false;
        $scope.tab4 = false;
		$scope.tab5 = true;
		


    }
    $scope.prev2 = function() {
		 $(window).scrollTop(0);
        $scope.tab2 = true;
        $scope.tab3 = false;

    }
    $scope.next4 = function() {
        $scope.tab4 = false;
        $scope.tab5 = true;



    }
    $scope.prev3 = function() {
        $scope.tab3 = true;
        $scope.tab4 = false;
        $scope.tab5 = false;

    }
    $scope.next5 = function() {
        $scope.tab5 = false;
        $scope.tab6 = true;



    }
    $scope.prev4 = function() {
        $scope.tab3 = true;
        $scope.tab4 = false;
        $scope.tab5 = false;

    }
    $scope.next6 = function() {
        $scope.tab6 = false;
        $scope.tab7 = true;



    }
    $scope.prev5 = function() {
        $scope.tab5 = true;
        $scope.tab6 = false;

    }
    $scope.next7 = function() {
        $scope.tab7 = false;
        $scope.tab8 = true;



    }
    $scope.prev6 = function() {
        $scope.tab6 = true;
        $scope.tab7 = false;

    }
    $scope.next8 = function() {
        $scope.tab8 = false;
        $scope.tab9 = true;


    }
    $scope.prev7 = function() {
        $scope.tab7 = true;
        $scope.tab8 = false;

    }
    $scope.next9 = function() {
        $scope.tab9 = false;
        $scope.tab10 = true;

    }
    $scope.prev8 = function() {
        $scope.tab8 = true;
        $scope.tab9 = false;

    }
    $scope.next10 = function() {
        $scope.tab10 = false;
        $scope.tab11 = true;


    }
    $scope.prev9 = function() {
        $scope.tab9 = true;
        $scope.tab10 = false;

    }
    $scope.prev9a = function() {
        $scope.tab9 = true;
        $scope.tab10 = false;

    }
    $scope.next11 = function() {
        $scope.tab11 = false;
        $scope.tab12 = true;

    }
    $scope.prev10 = function() {
        $scope.tab10 = true;
        $scope.tab11 = false;

    }
    $scope.next12 = function() {
        if (($scope.recommend1_definite_grey == false && $scope.recommend1_excellent_grey == false && $scope.recommend1_neutral_grey == false && $scope.recommend1_poor_grey == false && $scope.recommend1_vpoor_grey == false) || ($scope.recommend2_definite_grey == false && $scope.recommend2_excellent_grey == false && $scope.recommend2_neutral_grey == false && $scope.recommend2_poor_grey == false && $scope.recommend2_vpoor_grey == false)) {
            alert('Please select your feedback');
        } else {
            $scope.tab12 = false;
            $scope.tab13 = true;
        }


    }
    $scope.prev11 = function() {
        $scope.tab11 = true;
        $scope.tab12 = false;

    }
    $scope.next13 = function() {
        $scope.tab13 = false;
        $scope.tab14 = true;

    }
    $scope.prev12 = function() {
        $scope.tab12 = true;
        $scope.tab13 = false;

    }
    $scope.next14 = function() {
        // if ($scope.feedback.staffname === '' || typeof $scope.feedback.staffname === 'undefined') {
        // alert('Please enter staff name');

        // } 
        // else {
        $scope.tab14 = false;
        $scope.tab15 = true;

        // }

    }
    $scope.prev13 = function() {
        $scope.tab13 = true;
        $scope.tab14 = false;

    }
    $scope.next15 = function() {
        $scope.tab15 = false;
        $scope.tab16 = true;

    }
    $scope.prev14 = function() {
        $scope.tab14 = true;
        $scope.tab15 = false;

    }
    $scope.prev15 = function() {
        $scope.tab15 = true;
        $scope.tab16 = false;

    }

    $scope.gobackfeedback = function() {
		
        if ($scope.tab1 == true) {

            $location.path('/profile');

        }
        if ($scope.tab2 == true) {

            $scope.tab1 = true;
            $scope.tab2 = false;

        }
        if ($scope.tab3 == true) {

            $scope.tab2 = true;
            $scope.tab3 = false;

        }
        if ($scope.tab4 == true) {

            $scope.tab3 = true;
            $scope.tab4 = false;

        }
        if ($scope.tab5 == true) {

            $scope.tab4 = true;
            $scope.tab5 = false;

        }
        if ($scope.tab6 == true) {

            $scope.tab5 = true;
            $scope.tab6 = false;

        }
        if ($scope.tab7 == true) {

            $scope.tab6 = true;
            $scope.tab7 = false;

        }
        if ($scope.tab8 == true) {

            $scope.tab7 = true;
            $scope.tab8 = false;

        }
        if ($scope.tab9 == true) {

            $scope.tab8 = true;
            $scope.tab9 = false;

        }
        if ($scope.tab10 == true) {

            $scope.tab9 = true;
            $scope.tab10 = false;

        }
        if ($scope.tab11 == true) {

            $scope.tab10 = true;
            $scope.tab11 = false;

        }
        if ($scope.tab12 == true) {

            $scope.tab11 = true;
            $scope.tab12 = false;


        }
        if ($scope.tab13 == true) {

            $scope.tab12 = true;
            $scope.tab13 = false;

        }
        if ($scope.tab14 == true) {

            $scope.tab13 = true;
            $scope.tab14 = false;

        }
        if ($scope.tab15 == true) {
            $scope.tab14 = true;
            $scope.tab15 = false;

        }
        if ($scope.tab16 == true) {

            $scope.tab15 = true;
            $scope.tab16 = false;

        }


    }
	
	
	$scope.questionvalueset = function(v,key,q){
		$rootScope.positivefeedback = true;
		q.valuetext = v;
		$scope.feedback[key] = v;
		console.log($scope.feedback);
		$rootScope.overallScore[key] = v;
		$scope.overallSum($rootScope.overallScore);
		$scope.showerrorbox = false;
		angular.forEach($scope.questioset, function (questioncat, kcat) {
			   $scope.questioset[kcat].errortitle = false;
		});
		angular.forEach($scope.feedback, function (value, k) { 
           angular.forEach($scope.questioset, function (questioncat, kcat) {
			  
			   angular.forEach(questioncat.question, function (questionset, kq) {
				   if(k == questionset.shortkey){
					   if(value == 1 || value == 2){
						   console.log(questioncat);
						   $scope.questioset[kcat].errortitle = true;
						   $scope.showerrorbox = true;
						   $rootScope.positivefeedback = false
						   //$scope.$apply();
					   }
				   }
			   })	
		   })			   
        });  
		
	}
})