const d = new Date();
app.controller('interimFeedback', function ($rootScope, $scope, $http, $location) {
	$scope.typel = 'english';
	$scope.feedback = {};

	$rootScope.overallScore = [];

	$scope.step0 = true;
	$scope.step1 = false;
	$scope.next0 = function(){
		if($scope.feedback.contactnumber == undefined){
			alert('Please enter valid Mobile Name');
			return false;
		}
		if ($scope.feedback.contactnumber < 1111111111 || $scope.feedback.contactnumber > 9999999999) {
            alert('Please enter valid Mobile Name');
			return false;
        }
		$http.get($rootScope.baseurl_main + '/mobile_inpatient.php?mobile='+$scope.feedback.contactnumber, {timeout:20000}).then(function(responsedata) {
           
			if(responsedata.data.pinfo == 'NO'){
					$scope.step0 = false;
					$scope.step1 = true;
					$scope.feedback.name = '';
					$scope.feedback.section = 'INTERIM';
					$scope.backtonumber = false;
				}else{
					$scope.step0 = false;
					$scope.step2 = true;
					$scope.feedback.name = responsedata.data.pinfo.name;
					$scope.feedback.admissiondate = responsedata.data.pinfo.admited_date;
					$scope.feedback.email = responsedata.data.pinfo.email;
					$scope.feedback.contactnumber = responsedata.data.pinfo.mobile;
					$scope.feedback.bedno = responsedata.data.pinfo.bed_no;
					$scope.feedback.ward = responsedata.data.pinfo.ward;
					$scope.feedback.section = 'INTERIM';
					$scope.feedback.patientid = responsedata.data.pinfo.patient_id;
					$scope.backtonumber = true;
					console.log($scope.feedback);
				}
			},
            function myError(response) { 
				$rootScope.loader = false;
				//IN CASE INTERNET NOT THERE / SERVER DOWN
				$scope.step0 = false;
				$scope.step1 = true;
				$scope.feedback.name = '';
				$scope.feedback.section = 'INTERIM';
				$scope.backtonumber = false;
               
            }
        );
		
	}



	$scope.language = function (type) {
		$scope.typel = type;
		$('#englishid').removeClass('btn-primary');
		$('#kanadaid').removeClass('btn-primary');
		$('#malayalamid').removeClass('btn-primary');
		if (type == 'english') {
			$http.get('dist/interim/english.json').then(function (responsedata) {

				$scope.lang = responsedata.data;
				$('#englishid').addClass('btn-primary');

			});
		}
		if (type == 'lang2') {
			$http.get('dist/interim/lang2.json').then(function (responsedata) {

				$scope.lang = responsedata.data;
				$('#kanadaid').addClass('btn-primary');

			});
		}
		if (type == 'lang3') {
			$http.get('dist/interim/lang3.json').then(function (responsedata) {

				$scope.lang = responsedata.data;
				$('#malayalamid').addClass('btn-primary');
			});
		}
	}
	$scope.language('english');
	/*$scope.questionset = function(){
		
			 $http.get('dist/questionset.json').then(function(responsedata) {
			    
				$scope.questioset = responsedata.data;
				console.log($scope.questioset);
			    
			});
		
	}*/
	//$scope.questionset();
	window.setTimeout(function () {
		$(window).scrollTop(0);
	}, 0);

	// $scope.checkstatus = function() {
	// 	$scope.showoption = false;
	// 	var ischeck = false; // Initialize the ischeck variable inside the function

	// 	angular.forEach($scope.feedback.parameter.question, function(row, key) {
	// 		if (row.valuetext) { // No need to compare with true, as valuetext is already a boolean
	// 			ischeck = true; // Update the ischeck variable if any option is selected
	// 		}
	// 	});

	// 	$scope.showoption = ischeck; // Assign the updated value to $scope.showoption
	// };

	// $scope.showoption = false;
	// $scope.checkstatus = function() {
	// 	console.log($scope.feedback.parameter.question);
	// 	$scope.showoption = false;
	// 	angular.forEach($scope.feedback.parameter.question, function (row, key) {
	// 		if (row.valuetext === "true") {
	// 			row.valuetext = true;

	// 		}
	// 	});
	// }

	$scope.lastSelected = null;

	$scope.setLastSelected = function (selectedOption) {
		// Set p.valuetext of all options to false
		angular.forEach($scope.feedback.parameter.question, function (option) {
			option.valuetext = false;
		});

		// Set the valuetext of the last selected option to true
		selectedOption.valuetext = true;
		$scope.lastSelected = selectedOption;
	};



	$scope.questionvalueset = function (v, key, q) {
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
	// $scope.setupapplication = function(){
	// 	//$rootScope.loader = true;
	// 	var url = window.location.href;
	// 	//console.log(url);
	// 	var id = url.substring(url.lastIndexOf('=') + 1);
	// 	//alert(id);
	// 	$http.get($rootScope.baseurl_main + '/ward2.php?patientid='+id, {timeout:20000}).then(function(responsedata) {

	// 			$scope.wardlist = responsedata.data;
	// 			$scope.questioset = responsedata.data.question_set;

	// 		},
	//         function myError(response) {
	// 			$rootScope.loader = false;

	//         }
	//     );

	// }
	$scope.bed_no = [];
	$scope.setupapplication = function () {
		var question_set_INT = JSON.parse(localStorage.getItem("wardINT"));

		$scope.wardlist = question_set_INT;
		$rootScope.questioset = question_set_INT.question_set;


	}
	$scope.change_ward = function () {
		console.log($scope.feedback.ward);
		console.log($scope.wardlist);
		var foundWard = $scope.wardlist.ward.find(function (ward) {
			return ward.title === $scope.feedback.ward;
		});
		$scope.bed_no = foundWard.bedno;

	}
	$scope.setupapplication();
	$scope.dropdownvalue = '';
	$scope.feedback.parameter = [];
	$scope.feedback.other = '';
	$scope.activateselected = function () {

		$scope.feedback.parameter = {};
		angular.forEach($scope.questioset, function (value, key) {
			if (value.settitle == $scope.dropdownvalue) {
				$scope.feedback.parameter = value;
			}
		});

		//console.log($scope.feedback.parameter)
	}
	$scope.next1 = function () {
		if ($scope.feedback.name == "" || $scope.feedback.name == undefined) {
		  alert("Please Enter Patient Name");
		  return false;
		}
  
		if ($scope.feedback.patientid === undefined || $scope.feedback.patientid === "") {
			alert("Please Enter Patient ID");
			return false;
		  }
		$scope.feedback.patientid = $scope.feedback.patientid.toString();
  
		if (
		  $scope.feedback.patientid == "" ||
		  $scope.feedback.patientid == undefined ||
		  $scope.feedback.patientid == "NaN"
		) {
		  $scope.feedback.patientid = "";
		  alert("Please Enter Patient ID");
  
		  return false;
		}
		//alert($scope.feedback.ward);
		if ($scope.feedback.ward == "" || $scope.feedback.ward == undefined) {
		  alert("Please Select Ward");
		  return false;
		}
		if ($scope.feedback.bedno == "" || $scope.feedback.bedno == undefined) {
		  alert("Please Select Bed Number");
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
		  alert("Please Enter  Valid Mobile Number");
		  return false;
		}
	  
		// If all validations pass, proceed to the next page
		$scope.step1 = false;
		$scope.step2 = true;
		$(window).scrollTop(0);
	  
	  };
	$scope.prev1 = function () {
		$scope.step1 = true;
		$scope.step2 = false;
		$(window).scrollTop(0);
	}

	$scope.prev2 = function () {
		$scope.step2 = true;
		$scope.step3 = false;
		$(window).scrollTop(0);
	}

	$scope.next2 = function () {
		$scope.step2 = false;
		$scope.step3 = true;
		$(window).scrollTop(0);
	}

	$scope.next3 = function () {
		$scope.step3 = false;
		$scope.step4 = true;
		$(window).scrollTop(0);
	}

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



	}

	$scope.recommend1_definite_grey = -1;

	$scope.savefeedback = function () {
		//console.log($scope.feedback.parameter.question);

		var ischeck = false;
		angular.forEach($scope.feedback.parameter.question, function (value, k) {
			if (value.valuetext == true) {
				ischeck = true;
			}
		});

		if (ischeck == false) {
			alert('Please select any one option to submit');
			return false;
		}



		$rootScope.loader = true;
		$scope.feedback.patientType = "INTERIM";
		$scope.feedback.administratorId = $rootScope.adminId;
		$scope.feedback.wardid = $rootScope.wardid;
		$scope.feedback.recommend1Score = $scope.recommend1_definite_grey / 2;
		$http.post($rootScope.baseurl_main + '/savepatientfeedback_int.php?patient_id=' + $scope.feedback.patientid + '&administratorId=' + $rootScope.adminId, $scope.feedback).then(function (responsedata) {
			if (responsedata.status = "success") {
				$rootScope.loader = false;
				// navigator.showToast('Patient Feedback Submitted Successfully');
				//$location.path('/thankyou');
				$scope.step2 = false;
				$scope.step3 = false;
				$scope.step4 = true;
				$(window).scrollTop(0);
			}
			else {
				alert("Feeback already submitted for this patient!!")
			}


		}, function myError(response) {
			$rootScope.loader = false;

			alert("Please check your internet and try again!!")
		});


	}


})

