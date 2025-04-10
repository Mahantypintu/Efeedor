app.controller('PatientFeedbackCtrlOP', function ($rootScope, $scope, $http, $location) {
    // $scope.wardlistdata = function() {
    //     $rootScope.headerPage = 'Select Ward';
    //     /*var internet = $rootScope.internetcheck();
    //     if (internet == false) {
    //         return false;
    //     }*/
    //     $rootScope.loader = true;

    //     $http.get($rootScope.baseurl_main + '/department.php', {timeout:20000}).then(function(responsedata) {
    //             $rootScope.loader = false;
    //             $scope.wardlist = responsedata.data;
    //             localStorage.setItem('wardOP',JSON.stringify($scope.wardlist));
    //         },
    //         function myError(response) {
    // 			$rootScope.loader = false;
    // 			if(localStorage.getItem('wardOP')){
    // 				$scope.wardlist =  JSON.parse(localStorage.getItem('wardOP'));
    // 			}else{
    // 				alert('Internal server error');
    // 			}
    //         }
    //     );
    // }
    // $scope.wardlist = {};
    // $scope.wardlistdata();
    window.setTimeout(function () {
        $(window).scrollTop(0);
    }, 0);
    $scope.typel = 'english';
    $scope.type2 = 'English';
    $scope.feedback = {};
    $rootScope.language = function (type) {
        $scope.typel = type;
        if (type == 'english') {
            $http.get('dist/op/english.json').then(function (responsedata) {

                $rootScope.lang = responsedata.data;
                $scope.type2 = 'English';
            });
        }
        if (type == 'lang2') {
            $http.get('dist/op/lang2.json').then(function (responsedata) {

                $rootScope.lang = responsedata.data;
                $scope.type2 = 'ಕನ್ನಡ';
            });
        }
        if (type == 'lang3') {
            $http.get('dist/op/lang3.json').then(function (responsedata) {

                $rootScope.lang = responsedata.data;
                //$scope.type2 = 'हिंदी';
                $scope.type2 = 'മലയാളം';
                //	$scope.type2 = 'தமிழ்';
            });
        }
        $scope.feedback.langsub = type;

    }
    $rootScope.language('english');
    //console.log($rootScope);
    $rootScope.headerPage = $rootScope.wardtitle;
    var staffHelpfullnessScore = 0;
    var courtesyGuestExecutiveScore = 0;
    var regEfficiencyScore = 0;
    var compassionGuestRelativeScore = 0;
    var consultationWaitingScore = 0;
    var docCommunicationScore = 0;
    var courtesyNursingScore = 0;
    var radiologyScore = 0;
    var labScore = 0;
    var pharmacyScore = 0;
    var recommend1Score = 0;
    var recommend2Score = 0;
    var overallScore = 0;
    $rootScope.overallScore = [];

    var d = new Date();
    $scope.feedback.datetime = d.getTime();
    $scope.feedback.name = $rootScope.patientName;
    $scope.feedback.patientid = $rootScope.patientid;
    $rootScope.overallScore1 = 0;
    $rootScope.staffHelpfullnessScore1;
    $rootScope.promptScore1;
    $rootScope.compassionGuestRelativeScore1;
    $rootScope.radiologyScore1;
    $rootScope.communicationDischargeScore1;
    $rootScope.labScore1;
    $scope.feedback.otherReason = false;
    $scope.selfValue = false;
    $scope.attendantValue = false;
    $scope.reasonItems = ["Caring Attitude", "Compassion", "Professionalism", "Knowledge", "Promptness", "Helping Attitude", "Communication style", "Politeness"];



    $scope.a = ["Doctor", "Nurse", "Administration"];
    $scope.relationItems = ["Father", "Mother", "Son", "Daughter", "Wife", "Husband", "Uncle", "Aunt", "Others"];
    $scope.kannadaitems = ["ಆರೈಕೆಯ ವರ್ತನೆ", "ಸಹಾನುಭೂತಿ", "ವೃತ್ತಿಪರತೆ", "ಜ್ಞಾನ", "ಪ್ರಾಮಾಣಿಕತೆ", "ಸಹಾಯ ಮನೋಭಾವ", "ಸಂವಹನ ಶೈಲಿ ", "ಶಿಷ್ಟಾಚಾರ"];

    $scope.showHideAttendant = false;




    $scope.feedback.contactnumber = parseFloat($rootScope.contactnumber);
    $scope.feedback.emailid = $rootScope.email;



    $scope.overall_definite_grey = false;
    $scope.overall_excellent_grey = false;
    $scope.overall_neutral_grey = false;
    $scope.overall_poor_grey = false;
    $scope.overall_vpoor_grey = false;

    $scope.feedback.relationDropDown = function () {
        $scope.chk1 = $scope.feedback.relationshipText;

        if ($scope.chk1 === "Others") {
            $scope.othersEdit = true;

        } else {
            $scope.othersEdit = false;

        }
    }
    //Helpfullness of staff? - Start
    $rootScope.staffHelpfullnessScore = 0;
    $scope.staffHelpfullness_definite = function (para) {
        $rootScope.staffHelpfullnessScore = para;
        $scope.feedback.staffHelpfullnessScore = para;
        if (!('staffHelpfullnessScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['staffHelpfullnessScore'] = para;
        } else {
            $rootScope.overallScore['staffHelpfullnessScore'] = para;
        }


        $scope.overallSum($rootScope.overallScore);
    }

    $scope.not_staffHelpfullness_definite = function () {
        $rootScope.staffHelpfullnessScore = 0;
        $scope.feedback.staffHelpfullnessScore = 0;
        if (!('staffHelpfullnessScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['staffHelpfullnessScore'] = 0;
        } else {
            $rootScope.overallScore['staffHelpfullnessScore'] = 0;
        }
        $scope.overallSum($rootScope.overallScore);

    }
    //Helpfullness of staff? -- END



    // B. Courtesy and compassion of Guest Relations Executive -- Start
    $rootScope.courtesyGuestExecutiveScore = 0;
    $scope.courtesyGuestExecutive_definite = function (para) {
        $rootScope.courtesyGuestExecutiveScore = para;
        $scope.feedback.courtesyGuestExecutiveScore = para;
        if (!('courtesyGuestExecutiveScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['courtesyGuestExecutiveScore'] = para;
        } else {
            $rootScope.overallScore['courtesyGuestExecutiveScore'] = para;
        }


        $scope.overallSum($rootScope.overallScore);
    }

    $scope.not_courtesyGuestExecutive_definite = function () {
        $rootScope.courtesyGuestExecutiveScore = 0;
        $scope.feedback.courtesyGuestExecutiveScore = 0;
        if (!('courtesyGuestExecutiveScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['courtesyGuestExecutiveScore'] = 0;
        } else {
            $rootScope.overallScore['courtesyGuestExecutiveScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);

    }
    // B. Courtesy and compassion of Guest Relations Executive -- End


    // Communication about your condition by the Doctor - Start
    $rootScope.docCommunicationScore = 0;
    $scope.docCommunication_definite = function (para) {
        $rootScope.docCommunicationScore = para;
        $scope.feedback.docCommunicationScore = para;
        if (!('docCommunicationScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['docCommunicationScore'] = para;
        } else {
            $rootScope.overallScore['docCommunicationScore'] = para;
        }


        $scope.overallSum($rootScope.overallScore);

    }

    $scope.not_docCommunication_definite = function () {
        $rootScope.docCommunicationScore = 0;
        $scope.feedback.docCommunicationScore = 0;
        if (!('docCommunicationScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['docCommunicationScore'] = 0;
        } else {
            $rootScope.overallScore['docCommunicationScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);

    }

    // Communication about your condition by the Doctor - END 


    //Waiting time for consultation  -- Start
    $rootScope.consultationWaitingScore = 0;
    $scope.consultationWaiting_definite = function (para) {
        $rootScope.consultationWaitingScore = para;
        $scope.feedback.consultationWaitingScore = para;
        if (!('consultationWaitingScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['consultationWaitingScore'] = para;
        } else {
            $rootScope.overallScore['consultationWaitingScore'] = para;
        }


        $scope.overallSum($rootScope.overallScore);


    }

    $scope.not_consultationWaiting_definite = function () {
        $rootScope.consultationWaitingScore = 0;
        $scope.feedback.consultationWaitingScore = 0;
        if (!('consultationWaitingScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['consultationWaitingScore'] = 0;
        } else {
            $rootScope.overallScore['consultationWaitingScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);

    }
    //Waiting time for consultation  -- End



    //Courtesy and Compassion by Guest Relations Executive - Start
    $rootScope.compassionGuestRelativeScore = 0;
    $scope.compassionGuestRelative_definite = function (para) {
        $rootScope.compassionGuestRelativeScore = para;
        $scope.feedback.compassionGuestRelativeScore = para;
        if (!('compassionGuestRelativeScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['compassionGuestRelativeScore'] = para;
        } else {
            $rootScope.overallScore['compassionGuestRelativeScore'] = para;
        }


        $scope.overallSum($rootScope.overallScore);



    }

    $scope.not_compassionGuestRelative_definite = function () {
        $rootScope.compassionGuestRelativeScore = 0;
        $scope.feedback.compassionGuestRelativeScore = 0;
        if (!('compassionGuestRelativeScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['compassionGuestRelativeScore'] = 0;
        } else {
            $rootScope.overallScore['compassionGuestRelativeScore'] = 0;
        }

        $scope.overallSum($rootScope.overallScore);

    }
    //Courtesy and Compassion by Guest Relations Executive -- End

    //Radiology Services -- Start 
    $rootScope.radiologyScore = 0;
    $scope.radiology_definite = function (para) {

        $rootScope.radiologyScore = para;
        $scope.feedback.radiologyScore = para;
        if (!('radiologyScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['radiologyScore'] = para;
        } else {
            $rootScope.overallScore['radiologyScore'] = para;
        }


        $scope.overallSum($rootScope.overallScore);


    }

    $scope.not_radiology_definite = function () {

        $rootScope.radiologyScore = 0;
        $scope.feedback.radiologyScore = 0;
        if (!('radiologyScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['radiologyScore'] = 0;
        } else {
            $rootScope.overallScore['radiologyScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);

    }

    //Radiology Services - End	



    // Lab Services - Start 
    $rootScope.labScore = 0;
    $scope.lab_definite = function (para) {
        $rootScope.labScore = para;
        $scope.feedback.labScore = para;
        if (!('labScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['labScore'] = para;
        } else {
            $rootScope.overallScore['labScore'] = para;
        }


        $scope.overallSum($rootScope.overallScore);

    }

    $scope.not_lab_definite = function () {
        $rootScope.labScore = 0;
        $scope.feedback.labScore = 0;
        if (!('labScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['labScore'] = 0;
        } else {
            $rootScope.overallScore['labScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);
    }
    // Lab Service -- End

    //Courtesy and Compassion of nursing staff -- Start
    $rootScope.courtesyNursingScore = 0;
    $scope.courtesyNursing_definite = function (para) {
        $rootScope.courtesyNursingScore = para;
        $scope.feedback.courtesyNursingScore = para;
        if (!('courtesyNursingScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['courtesyNursingScore'] = para;
        } else {
            $rootScope.overallScore['courtesyNursingScore'] = para;
        }


        $scope.overallSum($rootScope.overallScore);

    }

    $scope.not_courtesyNursing_definite = function () {
        $rootScope.courtesyNursingScore = 0;
        $scope.feedback.courtesyNursingScore = 0;
        if (!('courtesyNursingScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['courtesyNursingScore'] = 0;
        } else {
            $rootScope.overallScore['courtesyNursingScore'] = 0;
        }

        $scope.overallSum($rootScope.overallScore);

    }

    //Courtesy and Compassion of nursing staff -- End	


    // Pharmacy Services
    $rootScope.pharmacyScore = 0;
    $scope.pharmacy_definite = function (para) {
        $rootScope.pharmacyScore = para;
        $scope.feedback.pharmacyScore = para;
        if (!('pharmacyScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['pharmacyScore'] = para;
        } else {
            $rootScope.overallScore['pharmacyScore'] = para;
        }


        $scope.overallSum($rootScope.overallScore);

    }
    $scope.not_pharmacy_definite = function () {
        $rootScope.pharmacyScore = 0;
        $scope.feedback.pharmacyScore = 0;
        if (!('pharmacyScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['pharmacyScore'] = 0;
        } else {
            $rootScope.overallScore['pharmacyScore'] = 0;
        }


        $scope.overallSum($rootScope.overallScore);
    }

    //Pharmacy Services - End


    $scope.recommend1_definite_grey = false;
    $scope.recommend1_excellent_grey = false;
    $scope.recommend1_neutral_grey = false;
    $scope.recommend1_poor_grey = false;
    $scope.recommend1_vpoor_grey = false;

    $scope.recommend1_definite = function () {
        window.recommend1Score = 5;
        $scope.feedback.recommend1Score = 5;




        $scope.recommend1_definite_grey = true;
        $scope.recommend1_excellent_grey = false;
        $scope.recommend1_neutral_grey = false;
        $scope.recommend1_poor_grey = false;
        $scope.recommend1_vpoor_grey = false;

    }

    $scope.not_recommend1_definite = function () {
        window.recommend1Score = 0;
        $scope.feedback.recommend1Score = 0;




        $scope.recommend1_definite_grey = false;
        $scope.recommend1_excellent_grey = false;
        $scope.recommend1_neutral_grey = false;
        $scope.recommend1_poor_grey = false;
        $scope.recommend1_vpoor_grey = false;

    }

    $scope.recommend1_excellent = function () {
        window.recommend1Score = 4;
        $scope.feedback.recommend1Score = 4;




        $scope.recommend1_definite_grey = false;
        $scope.recommend1_excellent_grey = true;
        $scope.recommend1_neutral_grey = false;
        $scope.recommend1_poor_grey = false;
        $scope.recommend1_vpoor_grey = false;

    }
    $scope.not_recommend1_excellent = function () {
        window.recommend1Score = 0;
        $scope.feedback.recommend1Score = 0;




        $scope.recommend1_definite_grey = false;
        $scope.recommend1_excellent_grey = false;
        $scope.recommend1_neutral_grey = false;
        $scope.recommend1_poor_grey = false;
        $scope.recommend1_vpoor_grey = false;

    }
    $scope.recommend1_neutral = function () {
        window.recommend1Score = 3;
        $scope.feedback.recommend1Score = 3;



        $scope.recommend1_definite_grey = false;
        $scope.recommend1_excellent_grey = false;
        $scope.recommend1_neutral_grey = true;
        $scope.recommend1_poor_grey = false;
        $scope.recommend1_vpoor_grey = false;

    }
    $scope.not_recommend1_neutral = function () {
        window.recommend1Score = 0;
        $scope.feedback.recommend1Score = 0;



        $scope.recommend1_definite_grey = false;
        $scope.recommend1_excellent_grey = false;
        $scope.recommend1_neutral_grey = false;
        $scope.recommend1_poor_grey = false;
        $scope.recommend1_vpoor_grey = false;

    }
    $scope.recommend1_poor = function () {
        window.recommend1Score = 2;
        $scope.feedback.recommend1Score = 2;



        $scope.recommend1_definite_grey = false;
        $scope.recommend1_excellent_grey = false;
        $scope.recommend1_neutral_grey = false;
        $scope.recommend1_poor_grey = true;
        $scope.recommend1_vpoor_grey = false;

    }
    $scope.not_recommend1_poor = function () {
        window.recommend1Score = 0;
        $scope.feedback.recommend1Score = 0;



        $scope.recommend1_definite_grey = false;
        $scope.recommend1_excellent_grey = false;
        $scope.recommend1_neutral_grey = false;
        $scope.recommend1_poor_grey = false;
        $scope.recommend1_vpoor_grey = false;

    }
    $scope.recommend1_vpoor = function () {
        window.recommend1Score = 1;
        $scope.feedback.recommend1Score = 1;




        $scope.recommend1_definite_grey = false;
        $scope.recommend1_excellent_grey = false;
        $scope.recommend1_neutral_grey = false;
        $scope.recommend1_poor_grey = false;
        $scope.recommend1_vpoor_grey = true;

    }
    $scope.not_recommend1_vpoor = function () {
        window.recommend1Score = 0;
        $scope.feedback.recommend1Score = 0;


        $scope.recommend1_definite_grey = false;
        $scope.recommend1_excellent_grey = false;
        $scope.recommend1_neutral_grey = false;
        $scope.recommend1_poor_grey = false;
        $scope.recommend1_vpoor_grey = false;

    }

    $scope.recommend2_definite_grey = false;
    $scope.recommend2_excellent_grey = false;
    $scope.recommend2_neutral_grey = false;
    $scope.recommend2_poor_grey = false;
    $scope.recommend2_vpoor_grey = false;
    $scope.recommend2_definite = function () {
        window.recommend2Score = 5;
        $scope.feedback.recommend2Score = 5;



        $scope.recommend2_definite_grey = true;
        $scope.recommend2_excellent_grey = false;
        $scope.recommend2_neutral_grey = false;
        $scope.recommend2_poor_grey = false;
        $scope.recommend2_vpoor_grey = false;

    }
    $scope.not_recommend2_definite = function () {
        window.recommend2Score = 0;
        $scope.feedback.recommend2Score = 0;



        $scope.recommend2_definite_grey = false;
        $scope.recommend2_excellent_grey = false;
        $scope.recommend2_neutral_grey = false;
        $scope.recommend2_poor_grey = false;
        $scope.recommend2_vpoor_grey = false;

    }
    $scope.recommend2_excellent = function () {
        window.recommend2Score = 4;
        $scope.feedback.recommend2Score = 4;



        $scope.recommend2_definite_grey = false;
        $scope.recommend2_excellent_grey = true;
        $scope.recommend2_neutral_grey = false;
        $scope.recommend2_poor_grey = false;
        $scope.recommend2_vpoor_grey = false;

    }
    $scope.not_recommend2_excellent = function () {
        window.recommend2Score = 0;
        $scope.feedback.recommend2Score = 0;



        $scope.recommend2_definite_grey = false;
        $scope.recommend2_excellent_grey = false;
        $scope.recommend2_neutral_grey = false;
        $scope.recommend2_poor_grey = false;
        $scope.recommend2_vpoor_grey = false;

    }
    $scope.recommend2_neutral = function () {
        window.recommend2Score = 3;
        $scope.feedback.recommend2Score = 3;

        $scope.recommend2_definite_grey = false;
        $scope.recommend2_excellent_grey = false;
        $scope.recommend2_neutral_grey = true;
        $scope.recommend2_poor_grey = false;
        $scope.recommend2_vpoor_grey = false;


    }
    $scope.not_recommend2_neutral = function () {
        window.recommend2Score = 0;
        $scope.feedback.recommend2Score = 0;

        $scope.recommend2_definite_grey = false;
        $scope.recommend2_excellent_grey = false;
        $scope.recommend2_neutral_grey = false;
        $scope.recommend2_poor_grey = false;
        $scope.recommend2_vpoor_grey = false;


    }
    $scope.recommend2_poor = function () {
        window.recommend2Score = 2;
        $scope.feedback.recommend2Score = 2;




        $scope.recommend2_definite_grey = false;
        $scope.recommend2_excellent_grey = false;
        $scope.recommend2_neutral_grey = false;
        $scope.recommend2_poor_grey = true;
        $scope.recommend2_vpoor_grey = false;

    }

    $scope.not_recommend2_poor = function () {
        window.recommend2Score = 0;
        $scope.feedback.recommend2Score = 0;




        $scope.recommend2_definite_grey = false;
        $scope.recommend2_excellent_grey = false;
        $scope.recommend2_neutral_grey = false;
        $scope.recommend2_poor_grey = false;
        $scope.recommend2_vpoor_grey = false;

    }
    $scope.recommend2_vpoor = function () {
        window.recommend2Score = 1;
        $scope.feedback.recommend2Score = 1;




        $scope.recommend2_definite_grey = false;
        $scope.recommend2_excellent_grey = false;
        $scope.recommend2_neutral_grey = false;
        $scope.recommend2_poor_grey = false;
        $scope.recommend2_vpoor_grey = true;

    }

    $scope.not_recommend2_vpoor = function () {

        window.recommend2Score = 0;
        $scope.feedback.recommend2Score = 0;




        $scope.recommend2_definite_grey = false;
        $scope.recommend2_excellent_grey = false;
        $scope.recommend2_neutral_grey = false;
        $scope.recommend2_poor_grey = false;
        $scope.recommend2_vpoor_grey = false;

    }



    // Efficiency of registration process -- Start
    $rootScope.regEfficiencyScore = 0;
    $scope.regEfficiency_definite = function (para) {
        $rootScope.regEfficiencyScore = para;
        $scope.feedback.regEfficiencyScore = para;
        if (!('regEfficiencyScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['regEfficiencyScore'] = para;
        } else {
            $rootScope.overallScore['regEfficiencyScore'] = para;
        }
        console.log($rootScope.overallScore);
        $scope.overallSum($rootScope.overallScore);


    }

    $scope.not_regEfficiency_definite = function () {
        $rootScope.regEfficiencyScore = 0;
        $scope.feedback.regEfficiencyScore = 0;
        if (!('regEfficiencyScore' in $rootScope.overallScore)) {
            $rootScope.overallScore['regEfficiencyScore'] = 0;
        } else {
            $rootScope.overallScore['regEfficiencyScore'] = 0;
        }

        console.log($rootScope.overallScore);
        $scope.overallSum($rootScope.overallScore);


    }
    // Efficiency of registration process -- End



    $scope.overallSum = function (obj) {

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


        $scope.handelbelowsection();

    }

    $scope.reception = false;
    $scope.registration = false;
    $scope.nurtionreview = false;
    $scope.diagnostic = false;
    $scope.para5 = false;
    $scope.handelbelowsection = function () {

        if (($scope.feedback.reception1 == 1 || $scope.feedback.reception1 == 2) || ($scope.feedback.reception2 == 1 || $scope.feedback.reception2 == 2) || ($scope.feedback.reception3 == 1 || $scope.feedback.reception3 == 2)) {
            $scope.reception = true;
        } else {
            $scope.reception = false;
        }

        if (($scope.feedback.registration1 == 1 || $scope.feedback.registration1 == 2) || ($scope.feedback.registration2 == 1 || $scope.feedback.registration2 == 2) || ($scope.feedback.registration3 == 1 || $scope.feedback.registration3 == 2)) {
            $scope.registration = true;
        } else {
            $scope.registration = false;
        }

        if (($scope.feedback.doctor1 == 1 || $scope.feedback.doctor1 == 2) || ($scope.feedback.doctor2 == 1 || $scope.feedback.doctor2 == 2)) {
            $scope.nurtionreview = true;
        } else {
            $scope.nurtionreview = false;
        }
        if (($scope.feedback.services1 == 1 || $scope.feedback.services1 == 2) || ($scope.feedback.services2 == 1 || $scope.feedback.services2 == 2) || ($scope.feedback.services3 == 1 || $scope.feedback.services3 == 2) || ($scope.feedback.services4 == 1 || $scope.feedback.services4 == 2)) {
            $scope.diagnostic = true;
        } else {
            $scope.diagnostic = false;
        }

        if (($scope.feedback.opd2 == 1 || $scope.feedback.opd2 == 2) || ($scope.feedback.opd1 == 1 || $scope.feedback.opd1 == 2)) {
            $scope.para5 = true;
        } else {
            $scope.para5 = false;
        }
    }

    $scope.selfClick = function () {


        $scope.selfValue = true;
        $scope.attendantValue = false;

    }

    $scope.attendantClick = function () {


        $scope.attendantValue = true;
        $scope.selfValue = false;

    }


    $scope.recommend1_definite_grey = -1;


    $scope.$watch('recommend1_definite_grey', function (newVal) {
        document.getElementById('npsdtractor').style.display = 'none'; // Hide by default

        if (newVal >= 0 && newVal <= 6) {
            document.getElementById('npsdtractor').style.display = 'block'; // Show for values 0-6
        }
    });


    $scope.savefeedbackOP = function () {
        if ($scope.recommend1_definite_grey == 0 || $scope.recommend1_definite_grey > 0) {
            console.log('ok');
        } else {
            alert('Please select any value between 0 to 10 for how  likely you are to recommend this hospital to others');
            return false;
        }

        if (
            ($scope.feedback.recommend1Score >= 0 && $scope.feedback.recommend1Score <= 3) &&
            ($scope.feedback.detractorcomment === "" || $scope.feedback.detractorcomment === undefined)
        ) {
            alert("Please describe reason for low rating");
            return false;
        }

        //if ($scope.feedback.staffname === '' || typeof $scope.feedback.staffname === 'undefined') {
        // alert('Please enter staff name');
        //}
        /*if($scope.attendantValue == true){
            if($scope.feedback.relationshipText == '' || $scope.feedback.relationshipText == undefined){
                alert("Please provide relation with Attendant")
                return false
            }
        }*/


        $rootScope.loader = true;
        $scope.feedback.patientType = "Out-Patient";
        $scope.feedback.loginemail = $rootScope.profilen.data.email;
        $scope.feedback.administratorId = $rootScope.adminId;
        $scope.feedback.wardid = $rootScope.wardid;
        $scope.feedback.recommend1Score = $scope.recommend1_definite_grey / 2;
        $http.post($rootScope.baseurl_main + '/saveoutpatientfeedback.php?patient_id=' + $rootScope.patientid + '&administratorId=' + $rootScope.adminId, $scope.feedback).then(function (responsedata) {
            if (responsedata.status = "success") {
                $rootScope.loader = false;
                // navigator.showToast('Patient Feedback Submitted Successfully');
                $location.path('/thankyou');
            }
            else {
                alert("Feeback already submitted for this patient!!")
            }


        }, function myError(response) {
            $rootScope.loader = false;
            var dataset = [];
            if (localStorage.getItem("feedbackstore_OP")) {
                dataset = JSON.parse(localStorage.getItem("feedbackstore_OP"));
            }

            dataset.push($scope.feedback);
            localStorage.setItem("feedbackstore_OP", JSON.stringify(dataset));
            if (localStorage.getItem("feedbackstore_OP")) {
                dataset = JSON.parse(localStorage.getItem("feedbackstore_OP"));
                $rootScope.feedbackstored_OP = dataset.length;

            }
            //						alert("Feeback stored in device please sink when connect to internet!!")
            $location.path('/thankyou');
        }
        );


    }

    $scope.savefeedbackKannada = function () {

        if ($scope.feedback.staffname === '' || typeof $scope.feedback.staffname === 'undefined') {
            navigator.showToast('Please enter staff name');

        } else {
            // $http.post($rootScope.baseurl_main + '/savepatientfeedback.php?patient_id=' + $rootScope.patientid + '&administratorId=' + $rootScope.adminId, $scope.feedback).then(function(responsedata) {
            // $rootScope.loader = false;
            // navigator.showToast('Patient Feedback Submitted Successfully');
            //    			if(responsedata.data.status == 'success'){
            $location.path('/thankyouKannada');
            //    			}else{
            //    				console.log(responsedata);
            //    				alert(responsedata.data.message);
            //    			}
            // });
        }
    }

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


    $scope.animate = function () {

        $('div.tab').each(function () {
            $(this).hide(200, function () {
                $(this).show(700);
            });
        });
    }
    $scope.next1 = function () {
        if ($scope.feedback.name == "" || $scope.feedback.name == undefined) {
            alert("Please Enter Patient Name");
            return false;
        }
        if ($scope.feedback.patientid == "" || $scope.feedback.patientid == undefined) {
            alert("Please enter your UHID");
            return false;
        }


        $scope.feedback.patientid = $scope.feedback.patientid.toString();

        if (
            $scope.feedback.patientid == "" ||
            $scope.feedback.patientid == undefined ||
            $scope.feedback.patientid == "NaN"
        ) {
            $scope.feedback.patientid = "";
            alert("Please enter your UHID");

            return false;
        }
        //alert($scope.feedback.ward);
        if ($scope.feedback.ward == "" || $scope.feedback.ward == undefined) {
            alert("Please Select Department");
            return false;
        }

        // if (
        //   isNaN($scope.feedback.contactnumber) ||
        //   $scope.feedback.contactnumber == null
        // ) {
        //   $scope.tab1 = false;
        //   $scope.tab2 = true;
        //   $(window).scrollTop(0);
        //   return true;
        // }
        // if (
        //   $scope.feedback.contactnumber < 1111111111 ||
        //   $scope.feedback.contactnumber > 9999999999
        // ) {
        //   alert("Please enter valid Mobile Number");
        //   return false;
        // } else {
        //   $scope.tab1 = false;
        //   $scope.tab2 = true;
        //   $(window).scrollTop(0);
        // }

        if (
            $scope.feedback.contactnumber === undefined ||
            $scope.feedback.contactnumber === ""
        ) {
            alert("Please Enter Valid Mobile Number");
            return false;
        }

        if (isNaN($scope.feedback.contactnumber)) {
            alert("Please Enter Valid Mobile Number");
            return false;
        }

        if (
            $scope.feedback.contactnumber < 1111111111 ||
            $scope.feedback.contactnumber > 9999999999
        ) {
            alert("Please Enter Valid Mobile Number");
            return false;
        }

        // If all validations pass, proceed to the next page
        $scope.tab1 = false;
        $scope.tab2 = true;
        $(window).scrollTop(0);

    };

    $scope.next2 = function () {
        // $(window).scrollTop(0);
        // $scope.tab2 = false;
        // $scope.tab3 = true;
        //wrong
        var resonSet = [];
        if ($scope.feedback.reason) {
            console.log($scope.feedback.reason);
            angular.forEach($scope.feedback.reason, function (value, key) {
                if (value === true) {
                    resonSet.push(key);
                }
            })

        }
        angular.forEach(
            $scope.feedback.reasonSet,
            function (reasonValue, reasonKey) {
                for (let key in reasonValue) {
                    $scope.feedback.reason[key] = reasonValue[key];
                }
            }
        );

        var commentSet = [];
        if ($scope.feedback.comment) {
            console.log($scope.feedback.comment);
            angular.forEach($scope.feedback.comment, function (value, key) {
                if (value.length > 0) {
                    commentSet.push(key);
                }
            })

        }

        angular.forEach(
            $scope.feedback.commentSet,
            function (reasonValue, reasonKey) {
                for (let key in reasonValue) {
                    $scope.feedback.comment[key] = reasonValue[key];
                }
            }
        );
        // console.log(commentSet);


        // console.log(resonSet);
        // console.log($scope.feedback);
        // console.log($scope.question_set);
        // console.log($scope.questioset);
        var isValid = false;
        var isValid_form = true;

        angular.forEach($scope.questioset, function (value, key) {
            var question = value.question;
            angular.forEach(question, function (qvalue, qkey) {
                if (qvalue.valuetext > 0) {
                    isValid = true;
                }
            })
        })
        //CHECK FOR ANY Question selected or not
        if (isValid == false) {
            alert('Please rate the questions to proceed.');
            isValid_form = false;
            return false;
        }
        //CHECK for Value where 1 / 2
        angular.forEach($scope.questioset, function (value, key) {
            var question = value.question;
            angular.forEach(question, function (qvalue, qkey) {
                if (qvalue.valuetext == 1 || qvalue.valuetext == 2) {

                    var isvalid_negative = false;

                    // angular.forEach($scope.feedback.comment, function (crow, cKey) {
                    //   if (cKey == qvalue.type && (crow != "" || crow != null)) {
                    // 	isvalid_negative = true;
                    //   }
                    // });

                    angular.forEach(qvalue.negative, function (row, rowKey) {
                        angular.forEach($scope.feedback.reason, function (r, rk) {
                            if (row.shortkey === rk && r === true) {
                                isvalid_negative = true;
                            }
                        });
                    });

                    // angular.forEach(qvalue.average, function (row, rowKey) {
                    //   angular.forEach($scope.feedback.reason, function (r, rk) {
                    // 	if (row.shortkey === rk && r === true) {
                    // 	  isvalid_negative = true;
                    // 	}
                    //   });
                    // });

                    // angular.forEach(qvalue.poor, function (row, rowKey) {
                    //   angular.forEach($scope.feedback.reason, function (r, rk) {
                    // 	if (row.shortkey === rk && r === true) {
                    // 	  isvalid_negative = true;
                    // 	}
                    //   });
                    // });

                    // angular.forEach(qvalue.good, function (row, rowKey) {
                    //   angular.forEach($scope.feedback.reason, function (r, rk) {
                    //     if (row.shortkey === rk && r === true) {
                    //       isvalid_negative = true;
                    //     }
                    //   });
                    // });

                    // angular.forEach(qvalue.excellent, function (row, rowKey) {
                    //   angular.forEach($scope.feedback.reason, function (r, rk) {
                    //     if (row.shortkey === rk && r === true) {
                    //       isvalid_negative = true;
                    //     }
                    //   });
                    // });

                    if (isvalid_negative == false) {
                        alert(
                            "Please select your reason for giving a negative rating in " +
                            qvalue.question
                        );
                        isValid_form = false;
                        return false;
                    }
                }
            })
        })
        if (isValid_form == true) {
            $(window).scrollTop(0);
            $scope.tab2 = false;
            $scope.tab3 = true;
        }

    };


    $scope.prev1 = function () {
        $scope.tab1 = true;
        $scope.tab2 = false;

    }
    $scope.next3 = function () {

        $scope.tab3 = false;
        $scope.tab4 = true;


    }
    $scope.prev2 = function () {
        $scope.tab2 = true;
        $scope.tab3 = false;

    }
    $scope.next4 = function () {
        $scope.tab4 = false;
        $scope.tab5 = true;



    }
    $scope.prev3 = function () {
        $scope.tab3 = true;
        $scope.tab4 = false;

    }
    $scope.next5 = function () {
        $scope.tab5 = false;
        $scope.tab6 = true;



    }
    $scope.prev4 = function () {
        $scope.tab4 = true;
        $scope.tab5 = false;

    }
    $scope.next6 = function () {
        $scope.tab6 = false;
        $scope.tab7 = true;



    }
    $scope.prev5 = function () {
        $scope.tab5 = true;
        $scope.tab6 = false;

    }
    $scope.next7 = function () {
        $scope.tab7 = false;
        $scope.tab8 = true;



    }
    $scope.prev6 = function () {
        $scope.tab6 = true;
        $scope.tab7 = false;

    }
    $scope.next8 = function () {
        $scope.tab8 = false;
        $scope.tab9 = true;


    }
    $scope.prev7 = function () {
        $scope.tab7 = true;
        $scope.tab8 = false;

    }
    $scope.next9 = function () {
        $scope.tab9 = false;
        $scope.tab10 = true;

    }
    $scope.prev8 = function () {
        $scope.tab8 = true;
        $scope.tab9 = false;

    }
    $scope.next10 = function () {
        $scope.tab10 = false;
        $scope.tab11 = true;


    }
    $scope.prev9 = function () {
        $scope.tab9 = true;
        $scope.tab10 = false;

    }
    $scope.prev9a = function () {
        $scope.tab9 = true;
        $scope.tab10 = false;

    }
    $scope.next11 = function () {
        $scope.tab11 = false;
        $scope.tab12 = true;

    }
    $scope.prev10 = function () {
        $scope.tab10 = true;
        $scope.tab11 = false;

    }
    $scope.next12 = function () {
        if (($scope.recommend1_definite_grey == false && $scope.recommend1_excellent_grey == false && $scope.recommend1_neutral_grey == false && $scope.recommend1_poor_grey == false && $scope.recommend1_vpoor_grey == false) || ($scope.recommend2_definite_grey == false && $scope.recommend2_excellent_grey == false && $scope.recommend2_neutral_grey == false && $scope.recommend2_poor_grey == false && $scope.recommend2_vpoor_grey == false)) {
            alert('Please select your feedback');
        } else {
            $scope.tab12 = false;
            $scope.tab13 = true;
        }


    }
    $scope.prev11 = function () {
        $scope.tab11 = true;
        $scope.tab12 = false;

    }
    $scope.next13 = function () {
        $scope.tab13 = false;
        $scope.tab14 = true;

    }
    $scope.prev12 = function () {
        $scope.tab12 = true;
        $scope.tab13 = false;

    }
    $scope.next14 = function () {
        // if ($scope.feedback.staffname === '' || typeof $scope.feedback.staffname === 'undefined') {
        // alert('Please enter staff name');

        // } 
        // else {
        $scope.tab14 = false;
        $scope.tab15 = true;

        // }

    }
    $scope.prev13 = function () {
        $scope.tab13 = true;
        $scope.tab14 = false;

    }
    $scope.next15 = function () {
        $scope.tab15 = false;
        $scope.tab16 = true;

    }
    $scope.prev14 = function () {
        $scope.tab14 = true;
        $scope.tab15 = false;

    }
    $scope.prev15 = function () {
        $scope.tab15 = true;
        $scope.tab16 = false;

    }

    $scope.gobackfeedback = function () {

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


    $scope.feedback.reasonSet = {};
    $scope.feedback.reason = {};

    $scope.feedback.commentSet = {};
    $scope.feedback.comment = {};


    $scope.questionvalueset = function (v, key, q) {
        $rootScope.positivefeedback = true;
        q.valuetext = v;
        //wrong
        if ($scope.feedback[key] != v) {
            if ($scope.feedback.reasonSet[q.type]) {
                $scope.feedback.reasonSet[q.type] = {};
            } else {
                $scope.feedback.reasonSet[q.type] = {};
            }
        }

        if ($scope.feedback[key] != v) {
            if ($scope.feedback.commentSet[q.type]) {
                $scope.feedback.commentSet[q.type] = {};

            } else {
                $scope.feedback.commentSet[q.type] = {};

            }
        }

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
                    console.log(questionset.shortkey);
                    if (k == questionset.shortkey) {
                        if (value == 1 || value == 2) {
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

    $scope.questionset = function () {
        var question_set_OP = JSON.parse(localStorage.getItem("wardOP"));

        $scope.wardlist = question_set_OP;
        $rootScope.questioset = question_set_OP.question_set;
    }
    $scope.questionset();

    $scope.setthevaluefeedback = function (v, value) {
        //$scope.feedback.comment[v] = value;
        console.log($scope.feedback);
    }





    /*$scope.doctorlist = function() {
       
        $rootScope.loader = true;

        $http.get($rootScope.baseurl_main + '/doctorlist.php', {timeout:20000}).then(function(responsedata) {
                $rootScope.loader = false;
                $scope.countryList = responsedata.data;
                localStorage.setItem('doctors',JSON.stringify($scope.countryList));
            },
            function myError(response) {
                $rootScope.loader = false;
                if(localStorage.getItem('doctors')){
                    $scope.countryList =  JSON.parse(localStorage.getItem('doctors'));
                }else{
                    alert('Internal server error');
                }
            }
        );
    }
	
    $scope.doctorlist();*/



    $scope.complete = function (string) {

        var output = [];
        angular.forEach($scope.countryList, function (country) {
            if (country.toLowerCase().indexOf(string.toLowerCase()) >= 0) {
                output.push(country);
            }
        });
        $scope.filterCountry = output;
    }
    $scope.fillTextbox = function (string) {
        $scope.country = string;
        $scope.filterCountry = null;
    }
})