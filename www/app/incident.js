
app.controller('incident', function ($rootScope, $scope, $http, $location) {
    $scope.typel = 'english';
    $scope.type2 = 'English';
    $scope.feedback = {};

    $rootScope.overallScore = [];

    $scope.step0 = false;
    $scope.step2 = true;
    $scope.next0 = function () {
        // Validation: Check if contact number is defined and in valid range
        if (
            !$scope.feedback.contactnumber ||
            $scope.feedback.contactnumber < 1111111111 ||
            $scope.feedback.contactnumber > 9999999999
        ) {
            alert("Please enter a valid mobile number or email id");
            return false;
        }

        if ($scope.feedback.pin == "" || $scope.feedback.pin == undefined) {
            alert("Please enter PIN");

            return false;
        }
        $http.get($rootScope.baseurl_main + '/esr_mobile_number.php?mobile=' + $scope.feedback.contactnumber + '&email=' + $scope.feedback.contactnumber + '&pin=' + $scope.feedback.pin, { timeout: 20000 }).then(function (responsedata) {

            if (responsedata.data.pinfo == 'NO') {
                alert(responsedata.data.message); // User feedback on error
                // $scope.step0 = false;
                // $scope.step1 = true;
                // $scope.feedback.name = '';
                // $scope.feedback.section = 'INCIDENT';
                // $scope.backtonumber = false;
            } else {
                $scope.step0 = false;
                $scope.step2 = true;
                $scope.feedback.name = responsedata.data.pinfo.name;
                $scope.feedback.admissiondate = responsedata.data.pinfo.admited_date;
                $scope.feedback.email = responsedata.data.pinfo.email;
                $scope.feedback.contactnumber = responsedata.data.pinfo.mobile;
                $scope.feedback.bedno = responsedata.data.pinfo.bed_no;
                $scope.feedback.ward = responsedata.data.pinfo.ward;
                $scope.feedback.role = responsedata.data.pinfo.role;
                $scope.feedback.section = 'INCIDENT';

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
                $scope.feedback.section = 'INCIDENT';
                $scope.backtonumber = false;

            }
        );

    }

    $scope.gobackfeedback = function () {
        if ($scope.step2 == true) {
            $location.path("/profile");
        }

        if ($scope.step3 == true) {
            $scope.step2 = true;
            $scope.step3 = false;
        }
        if ($scope.step4 == true) {
            $scope.step3 = true;
            $scope.step4 = false;
        }
        if ($scope.step5 == true) {
            $location.path("/profile");
        }

    }




    $scope.encodeFile = function (element) {
        var file = element.files[0];  // Get the uploaded file
        var formData = new FormData();
        formData.append('file', file);  // Append the file to FormData

        // Use $http to post the file to the server
        $http.post($rootScope.baseurl_main + '/upload_file.php', formData, {
            transformRequest: angular.identity,
            headers: { 'Content-Type': undefined }  // Let the browser set content type
        }).then(function (response) {
            if (response.data.file_url) {
                // Check if file_url is complete. If it's relative, prepend base URL
                var fileUrl = response.data.file_url;
                if (!fileUrl.startsWith('http')) {
                    fileUrl = $rootScope.baseurl_main + '/' + fileUrl;
                }

                // Store the file URL and name in the scope for display
                $scope.feedback.file = fileUrl;  // Store the full file URL
                $scope.feedback.fileName = file.name;  // Store the file name for display
            }
        }).catch(function (error) {
            console.error('Error uploading file:', error);
        });
    };

    $scope.encodeImage = function (input) {
        var file = input.files[0];

        if (file) {
            $scope.image = true;
            var reader = new FileReader();

            reader.onload = function (e) {
                var img = new Image();
                img.src = e.target.result;

                img.onload = function () {
                    var canvas = document.createElement('canvas');
                    var ctx = canvas.getContext('2d');

                    // Reduce image dimensions for smaller size
                    var MAX_WIDTH = 800;
                    var MAX_HEIGHT = 800;
                    var width = img.width;
                    var height = img.height;

                    if (width > MAX_WIDTH || height > MAX_HEIGHT) {
                        if (width > height) {
                            height *= MAX_WIDTH / width;
                            width = MAX_WIDTH;
                        } else {
                            width *= MAX_HEIGHT / height;
                            height = MAX_HEIGHT;
                        }
                    }

                    canvas.width = width;
                    canvas.height = height;
                    ctx.drawImage(img, 0, 0, width, height);

                    // Function to compress until Base64 is < 300KB
                    function compressImage(quality) {
                        return new Promise((resolve) => {
                            let compressedData = canvas.toDataURL('image/jpeg', quality);
                            let sizeInBytes = compressedData.length * (3 / 4); // Convert Base64 size to bytes
                            let sizeInKB = sizeInBytes / 1024; // Convert bytes to KB

                            if (sizeInKB <= 300) {
                                resolve(compressedData);
                            } else if (quality > 0.05) {
                                resolve(compressImage(quality - 0.05)); // Reduce quality stepwise
                            } else {
                                resolve(compressedData); // If quality is too low, still return image
                            }
                        });
                    }

                    // Start compression with an initial quality of 0.3 to ensure small size
                    compressImage(0.3).then((compressedImageData) => {
                        $scope.$apply(function () {
                            $scope.feedback.image = compressedImageData;
                        });
                    });
                };
            };

            reader.readAsDataURL(file);
        } else {
            $scope.feedback.image = null;
        }
    };



    // $scope.encodeImage = function (input) {
    //     var file = input.files[0];

    //     if (file) {
    //         var reader = new FileReader();

    //         reader.onload = function (e) {
    //             var img = new Image();
    //             img.src = e.target.result;

    //             img.onload = function () {
    //                 var canvas = document.createElement('canvas');
    //                 var ctx = canvas.getContext('2d');

    //                 var width = img.width;
    //                 var height = img.height;
    //                 var quality = 1.0; // Start with highest quality

    //                 var compressedImageData;
    //                 do {
    //                     // Set canvas size and draw image
    //                     canvas.width = width;
    //                     canvas.height = height;
    //                     ctx.clearRect(0, 0, width, height);
    //                     ctx.drawImage(img, 0, 0, width, height);

    //                     // Compress image
    //                     compressedImageData = canvas.toDataURL('image/jpeg', quality);
    //                     console.log("Size:", (compressedImageData.length / 1024).toFixed(2), "KB, Quality:", quality);

    //                     // Reduce quality & dimensions aggressively
    //                     quality -= 0.05;
    //                     width *= 0.95;
    //                     height *= 0.95;

    //                 } while (compressedImageData.length / 1024 > 300); // Keep looping until size ≤ 300KB

    //                 console.log("Final Image Size:", (compressedImageData.length / 1024).toFixed(2), "KB");

    //                 // Store Base64 in AngularJS model
    //                 $scope.$apply(function () {
    //                     $scope.feedback.image = compressedImageData;
    //                 });
    //             };
    //         };

    //         reader.readAsDataURL(file);
    //     } else {
    //         $scope.feedback.image = null;
    //     }
    // };









    $scope.language = function (type) {
        $scope.typel = type;
        $('#englishid').removeClass('btn-primary');
        $('#kanadaid').removeClass('btn-primary');
        $('#malayalamid').removeClass('btn-primary');
        if (type == 'english') {
            $http.get('dist/incident/english.json').then(function (responsedata) {

                $scope.lang = responsedata.data;
                $('#englishid').addClass('btn-primary');
                $scope.type2 = 'English';


            });
        }
        if (type == 'lang2') {
            $http.get('dist/incident/lang2.json').then(function (responsedata) {

                $scope.lang = responsedata.data;
                $('#kanadaid').addClass('btn-primary');
                $scope.type2 = 'ಕನ್ನಡ';


            });
        }
        if (type == 'lang3') {
            $http.get('dist/incident/lang3.json').then(function (responsedata) {

                $scope.lang = responsedata.data;
                $('#malayalamid').addClass('btn-primary');
                $scope.type2 = 'മലയാളം';
                //	$scope.type2 = 'தமிழ்';
            });
        }
        $scope.feedback.langsub = type;

    }
    $scope.language('english');

    window.setTimeout(function () {
        $(window).scrollTop(0);
    }, 0);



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

    $scope.selectedCategory = null;
    $scope.selectedQuestion = null;
    $scope.isSearchActive = false;
    $scope.searchChanged = function () {
        if ($scope.searchTextmain && $scope.searchTextmain.length >= 3) {
            $scope.isSearchActive = true; // Set the search active flag
            let foundCategory = null;
            let foundQuestion = null;

            // Loop through each category to find the question.
            for (let category of $scope.questioset) {
                foundQuestion = category.question_set.find(
                    (q) =>
                        q.question
                            .toLowerCase()
                            .includes($scope.searchTextmain.toLowerCase()) ||
                        q.questionk
                            .toLowerCase()
                            .includes($scope.searchTextmain.toLowerCase()) ||
                        q.questionm
                            .toLowerCase()
                            .includes($scope.searchTextmain.toLowerCase())
                );
                if (foundQuestion) {
                    foundCategory = category;
                    $scope.selectedCategory = foundCategory;
                    $scope.selectedQuestion = foundQuestion;
                    $scope.feedback.comment = {
                        settitle: $scope.searchTextmain,
                    };
                    $scope.step3 = true;
                    $scope.step2 = false;
                    break; // Exit the loop once a match is found
                }
            }

            if (foundQuestion) {
                $scope.selectedCategory = foundCategory;
                $scope.selectedQuestion = foundQuestion;
                $scope.step3 = true;
                $scope.step2 = false;
                $scope.activateCard(foundCategory);
            } else {
                $scope.feedback.other = $scope.searchTextmain;
                $scope.feedback.comment = {
                    settitle: $scope.searchTextmain,
                };
                $scope.step3 = true;
                $scope.step2 = false;
            }
        }
    };


    //for radio button
    $scope.selected = undefined;

    $scope.checkstatus = function (clickedQuestion) {
        angular.forEach($scope.feedback.parameter.question, function (question) {
            if (question === clickedQuestion) {
                question.showQuestion = true; // Show the clicked question
            } else {
                question.showQuestion = false; // Hide other questions

                question.valuetext = false; // Uncheck other checkboxes
            }
        });
    };

    $scope.checkstatus2s = function (z) {
        if (z.Others) {
            // Search for the question in the questioset.
            let foundQuestion = $scope.questioset.find(
                (set) => set.settitle == z.Others
            );

            if (foundQuestion) {
                // If found, activate the card for this question set.
                $scope.activateCard(foundQuestion);

                // Set step3 to true to show the selected question and category.
                $scope.step3 = true;
                $scope.step2 = false;
            } else {
                // If the "Others" option is selected and no corresponding question set is found.
                $scope.feedback.other = z.Others;
                $scope.feedback.comment = {
                    settitle: z.Others,
                };
                $scope.step3 = true;
                $scope.step2 = false;
            }
        } else {
            angular.forEach($scope.feedback.parameter.question, function (question) {
                question.showQuestion = false; // Hide all questions
                question.valuetext = false; // Uncheck all checkboxes
            });
        }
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

    $scope.bed_no = [];
    $scope.setupapplication = function () {
        var question_set_INCIDENT = JSON.parse(localStorage.getItem("wardINCIDENT"));

        $scope.wardlist = question_set_INCIDENT;
        $rootScope.questioset = question_set_INCIDENT.question_set;


    }
    $scope.setupapplication();
    $scope.change_ward = function () {
        console.log($scope.feedback.ward);
        console.log($scope.wardlist);
        var foundWard = $scope.wardlist.ward.find(function (ward) {
            return ward.title === $scope.feedback.ward;
        });
        $scope.bed_no = foundWard.bedno;

    }

    $scope.dropdownvalue = '';

    $scope.feedback.other = '';
    $scope.dept = false;

    $scope.activateselected = function () {
        $scope.feedback.parameter = {};

        angular.forEach($scope.questioset, function (value, key) {
            if (value.settitle == $scope.dropdownvalue) {
                $scope.feedback.parameter = value;
                console.log($scope.feedback.parameter);
                $scope.dept = true;

            }
        });
    };
    $scope.filterFunction = function (item) {
        if (!$scope.searchText || $scope.searchText.length < 3) return true; // If no search text, don't filter.
        var questionInCurrentLang;
        switch ($scope.typel) {
            case "english":
                questionInCurrentLang = item.question;
                break;
            case "lang2":
                questionInCurrentLang = item.questionk;
                break;
            case "lang3":
                questionInCurrentLang = item.questionm;
                break;
        }
        return questionInCurrentLang
            .toLowerCase()
            .includes($scope.searchText.toLowerCase());
    };

    $scope.filterQuestions = function (p) {
        if (!$scope.searchTextmain || $scope.searchTextmain.length < 3) return true; // If no search text or less than 3 characters, show all questions.

        let questionInCurrentLang;
        switch ($scope.typel) {
            case "english":
                questionInCurrentLang = p.question;
                break;
            case "lang2":
                questionInCurrentLang = p.questionk;
                break;
            case "lang3":
                questionInCurrentLang = p.questionm;
                break;
        }
        if (questionInCurrentLang) {
            return questionInCurrentLang
                .toLowerCase()
                .includes($scope.searchTextmain.toLowerCase());
        } else {
            return false;
        }
    };
    $scope.customTicket = function () {
        $scope.showBack = false;


        $scope.selectedParameterObject = {};
        $scope.feedback.other = $scope.searchTextmain;
        $scope.step3 = true;
        $scope.step2 = false;
        $scope.step4 = false;
    };

    $scope.selectQuestionCategory1 = function (Parameter, Question) {
        $scope.showBack = false;
        $scope.submit_as_concern = true;
        //$scope.selectedQuestionObject = Question;
        $scope.selectedQuestionObject = Question;
        var category = Question.category; // Access the 'category' property
        console.log(category);
        $scope.selectedParameterObject = Parameter;
        $scope.step3 = true;
        $scope.step2 = false;
        $scope.step4 = false;
    };

    $scope.selectQuestionCategory = function (Parameter, Question) {
        $scope.showBack = true;
        $scope.submit_as_concern = true;
        //$scope.selectedQuestionObject = Question;
        $scope.selectedQuestionObject = Question;
        var category = Question.category; // Access the 'category' property
        console.log(category);
        $scope.selectedParameterObject = Parameter;
        $scope.step3 = false;
        $scope.step2 = false;
        $scope.step4 = true;
    };

    $scope.OtherCategorySelected = '';
    // $scope.selectValuefromOption = function(){
    //   console.log('12321312312');
    //   console.log($scope.OtherCategorySelected);

    // }

    $scope.selectedQuestionObject = {};
    $scope.selectedParameterObject = {};
    $scope.showBack = false;
    $scope.selectQuestion = function (Question) {
        $scope.showBack = true;

        // Assign the value to category in the higher scope
        $scope.category = Question.category;

        $scope.selectedQuestionObject = Question;
        console.log($scope.category);
        $scope.step3 = true;
        $scope.step2 = false;
    };

    $scope.activateStepBasedOnShowBack = function () {
        if ($scope.showBack) {
            $scope.step3 = true;
        } else {
            $scope.step2 = false;
        }
    };

    $scope.activateCard = function (selectedItem) {
        $scope.step3 = true;
        $scope.step2 = false;

        $scope.condition2 = true;
    };

    $scope.dropdownvalue = "";



    $scope.feedback.other = "";




    $scope.next1 = function () {
        if ($scope.feedback.name == "" || $scope.feedback.name == undefined) {
            alert("Please Enter Patient Name");
            return false;
        }

        if ($scope.feedback.patientid === undefined || $scope.feedback.patientid === "") {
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
            alert("Please Select Ward");
            return false;
        }
        if ($scope.feedback.bedno == "" || $scope.feedback.bedno == undefined) {
            alert("Please Select Bed Number");
            return false;
        }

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
    $scope.prev0 = function () {
        $(window).scrollTop(0);
        $scope.step0 = true;
        $scope.step1 = false;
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
    $scope.prev5 = function () {
        $scope.step4 = true;
        $scope.step5 = false;
        $(window).scrollTop(0);
    }
    $scope.prev4 = function () {
        $scope.step3 = true;
        $scope.step4 = false;
        $(window).scrollTop(0);
    }
    $scope.prev3 = function () {
        if ($scope.showBack) {
            $scope.step2 = false;
            $scope.step3 = true;
            $scope.step4 = false;
            $(window).scrollTop(0);
        } else {
            $scope.step2 = true;
            $scope.step3 = false;
            $scope.step4 = false;

            $(window).scrollTop(0);
        }
    }
    var hour = new Date().getHours();

    if (hour < 12) {
        $scope.greeting = 'Good morning';
    } else if (hour < 18) {
        $scope.greeting = 'Good afternoon';
    } else {
        $scope.greeting = 'Good evening';
    }

    $scope.next4 = function () {

        if ($scope.feedback.other == "" || $scope.feedback.other == undefined) {

            $scope.description = false;

        } else {
            $scope.description = true;
        }

        if ($scope.feedback.incident_type == "" || $scope.feedback.incident_type == undefined) {
            $scope.feedback.incident_type = 'No-harm';
        }
        if ($scope.feedback.priority == "" || $scope.feedback.priority == undefined) {
            $scope.feedback.priority = 'Low';
        }

        if ($scope.feedback.ward == "" || $scope.feedback.ward == undefined) {
            $scope.feedback.ward = 'Others';
        }
        if ($scope.feedback.bedno == "" || $scope.feedback.bedno == undefined) {
            $scope.bed_no = ['Others'];
            $scope.feedback.bedno = 'Others';
        }

        // Proceed to the next step if all validations pass
        $scope.step4 = false;
        $scope.step5 = true;
    };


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
    $scope.isLiTagsEmpty = function (questions) {
        // Check if the li tags are empty
        return !questions || !questions.length || !questions.some(function (p) {
            return (
                p.question.trim() !== '' ||
                p.questionk.trim() !== '' ||
                p.questionm.trim() !== ''
            );
        });
    };


    $scope.pin_popup = function () {

        $http.get($rootScope.baseurl_main + '/forgotten_pin.php?mobile=' + $scope.feedback.pin_contactnumber + '&email=' + $scope.feedback.pin_contactnumber, { timeout: 20000 }).then(function (responsedata) {


            if (responsedata.data.pinfo == "NO") {

                if (
                    !$scope.feedback.pin_contactnumber ||
                    $scope.feedback.pin_contactnumber < 1111111111 ||
                    $scope.feedback.pin_contactnumber > 9999999999
                ) {
                    $scope.please = true;
                    $('#pinModel').modal('show');
                    // Set $scope.no_email back to false after 2 seconds
                    setTimeout(function () {
                        $scope.$apply(function () {
                            $scope.please = false;
                        });
                    }, 2000);
                } else {

                    $scope.no_email = true;
                    $('#pinModel').modal('show');

                    // Set $scope.no_email back to false after 2 seconds
                    setTimeout(function () {
                        $scope.$apply(function () {
                            $scope.no_email = false;
                        });
                    }, 2000);
                }

            } else {

                $scope.no_mobile = true;
                $('#pinModel').modal('hide');
                $('#forgotPin').modal('hide');

                // Set $scope.no_email back to false after 2 seconds
                setTimeout(function () {
                    $scope.$apply(function () {
                        $scope.no_mobile = false;
                    });
                }, 4000);

            }
        },

            function myError(response) {
                $rootScope.loader = false;

            }
        );

    }

    $scope.resend_pin = function () {

        $http.get($rootScope.baseurl_main + '/resend_pin.php?mobile=' + $scope.feedback.resend_contactnumber + '&email=' + $scope.feedback.resend_contactnumber, { timeout: 20000 }).then(function (responsedata) {


            if (responsedata.data.pinfo == "NO") {

                if (
                    !$scope.feedback.resend_contactnumber ||
                    $scope.feedback.resend_contactnumber < 1111111111 ||
                    $scope.feedback.resend_contactnumber > 9999999999
                ) {
                    $scope.please = true;
                    $('#pinModel').modal('show');
                    // Set $scope.no_email back to false after 2 seconds
                    setTimeout(function () {
                        $scope.$apply(function () {
                            $scope.please = false;
                        });
                    }, 2000);
                } else {

                    $scope.no_email = true;
                    $('#pinModel').modal('show');

                    // Set $scope.no_email back to false after 2 seconds
                    setTimeout(function () {
                        $scope.$apply(function () {
                            $scope.no_email = false;
                        });
                    }, 2000);
                }

            } else {

                $scope.resent_message = true;
                $('#pinModel').modal('hide');
                $('#resendPin').modal('hide');


                // Set $scope.no_email back to false after 2 seconds
                setTimeout(function () {
                    $scope.$apply(function () {
                        $scope.resent_message = false;
                    });
                }, 4000);

            }
        },

            function myError(response) {
                $rootScope.loader = false;

            }
        );

    }

    $scope.recommend1_definite_grey = -1;
    var d = new Date();
    $scope.feedback.datetime = d.getTime();

    $scope.feedback.tag_name = "";
    $scope.feedback.tag_patientid = "";
    $scope.feedback.tag_patient_type = "";
    $scope.feedback.tag_consultant = "";

    $scope.save_popup = function () {

        if ($scope.feedback.tag_name == "" || $scope.feedback.tag_name == undefined) {
            alert("Please enter patient name");
            return false;

        }
        if ($scope.feedback.tag_patientid == "" || $scope.feedback.tag_patientid == undefined) {
            alert("Please enter patient ID");
            return false;

        }
        if ($scope.feedback.tag_patient_type == "" || $scope.feedback.tag_patient_type == undefined) {
            alert("Please select patient type");
            return false;

        }
        if ($scope.feedback.tag_consultant == "" || $scope.feedback.tag_consultant == undefined) {
            alert("Please enter primary consultant");
            return false;

        }

        $scope.tagpatient = true;
        console.log($scope.feedback.tag_name);
        console.log($scope.feedback.tag_patientid);
        console.log($scope.feedback.tag_patient_type);
        console.log($scope.feedback.tag_consultant);
        $('#tagPatientModal').modal('hide');
    };

    $scope.savefeedback = function () {
        console.log($scope.feedback.tag_name);
        console.log($scope.feedback.tag_patientid);
        console.log($scope.feedback.tag_patient_type);
        console.log($scope.feedback.tag_consultant);
        if (!$scope.selectedParameterObject.question) {
            angular.forEach($scope.questioset, function (value, key) {
                if (value.settitle == $scope.OtherCategorySelected) {
                    $scope.selectedQuestionObject = value;

                    angular.forEach($scope.selectedQuestionObject.question, function (v, k) {
                        if (v.question == 'Others') {
                            $scope.selectedParameterObject = v;
                            $scope.selectedQuestionObject.question[k].valuetext = true;
                        }
                    })

                }

            });

            if (!$scope.selectedParameterObject.question) {
                let lastQuestion = $scope.questioset.slice(-1);
                lastQuestion[0].question[0].valuetext = true;
                $scope.selectedQuestionObject = lastQuestion[0];
                $scope.selectedParameterObject = lastQuestion[0].question[0];
            }

        }
        if ($scope.selectedParameterObject.shortname == 'Other' || $scope.selectedParameterObject.question == 'Others') {
            if ($scope.feedback.other == '' || $scope.feedback.other == undefined) {
                alert("Please Provide a comment because you have selected Other.");
                return false;
            }
        }

        $scope.feedback.name = $rootScope.profilen.data.name;
        $scope.feedback.email = $rootScope.profilen.data.email;
        $scope.feedback.contactnumber = $rootScope.profilen.data.mobile;
        $scope.feedback.role = $rootScope.profilen.data.emprole;
        $scope.feedback.patientid = $rootScope.profilen.data.empid;

        $rootScope.loader = true;

        $scope.feedback.patientType = "INCIDENT";

        $scope.feedback.administratorId = $rootScope.adminId;

        $scope.feedback.wardid = $rootScope.wardid;

        $scope.feedback.recommend1Score = $scope.recommend1_definite_grey / 2;

        $scope.feedback.reason = {};
        $scope.feedback.comment = {};
        $scope.feedback.comment[$scope.selectedParameterObject.type] = $scope.feedback.other;
        $scope.feedback.reason[$scope.selectedParameterObject.shortkey] = true;
        // $scope.feedback.parameter = $scope.selectedQuestionObject;
        // console.log( $scope.feedback);
        // return false;
        $http
            .post(
                $rootScope.baseurl_main +
                "/savepatientfeedback_incident.php?patient_id=" +
                $scope.feedback.patientid +
                "&administratorId=" +
                $rootScope.adminId,
                $scope.feedback
            )
            .then(
                function (responsedata) {
                    if ((responsedata.status = "success")) {
                        $rootScope.loader = false;
                        $scope.step6 = true;
                        $scope.step5 = false;
                    } else {
                        alert("Feeback already submitted for this patient!!");
                    }
                },
                function myError(response) {
                    $rootScope.loader = false;

                    alert("Please check your internet and try again!!");
                }
            );
    };




})

