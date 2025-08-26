/**
 * AngularJS Tutorial 1
 * @author Nick Kaye <nick.c.kaye@gmail.com>
 */
/**
 * Main AngularJS Web Application
 */
var app = angular.module('ehandorApp', [
    'ngRoute', 'ui.bootstrap', 'ngSanitize'
]);

/**
 * Configure the Routes
 */

app.config(['$routeProvider', function ($routeProvider) {
    $routeProvider
        // Home
        .when("/", {
            templateUrl: "views/users/login.html",
            controller: "ProfileCtrl"
        })
        .when("/forgot_password", {
            templateUrl: "views/users/forgot_password.html",
            controller: "ProfileCtrl"
        }).
        when("/login", {
            templateUrl: "views/users/login.html",
            controller: "ProfileCtrl"
        }).
        when("/contact_us", {
            templateUrl: "views/users/contact_us.html",
            controller: "ProfileCtrl"
        }).
        when("/term_condition", {
            templateUrl: "views/pages/termandcondition.html",
            controller: "ProfileCtrl"
        }).
        when("/profile", {
            templateUrl: "views/application/profile.html",
            controller: "ProfileCtrl"
        }).

        when("/setuppage", {
            templateUrl: "views/application/setuppage.html",
            controller: "ApplicationCtrl"

        }).
        when("/registration-success", {
            templateUrl: "views/users/registration-success.html",
            controller: "ProfileCtrl"

        }).
        when("/edit-profile", {
            templateUrl: "views/users/edit-profile.html",
            controller: "EditApplicatioCtrl"

        }).
        when("/googleLink", {
            templateUrl: "views/pages/googleLink.html",
            controller: "ApplicationCtrl"

        }).
        when("/thankyou", {
            templateUrl: "views/pages/thankyoupage.html",
            controller: "ApplicationCtrl"

        }).
        when("/thankyouKannada", {
            templateUrl: "views/pages/thankyoupageKannada.html",
            controller: "ApplicationCtrl"

        }).
        when("/about", {
            templateUrl: "views/pages/about.html",
            controller: "EditApplicatioCtrl"

        }).
        when("/termandcondition", {
            templateUrl: "views/pages/termandcondition.html",
            controller: "EditApplicatioCtrl"

        }).
        when("/support", {
            templateUrl: "views/pages/support.html"
        }).

        when("/qrscan_all", {
            templateUrl: "views/pages/qrscan_all.html"
        }).

        when("/share_all", {
            templateUrl: "views/pages/share_all.html"
        }).

        when("/qrscan", {
            templateUrl: "views/pages/qrscan.html"
        }).

        when("/qrscan_ip", {
            templateUrl: "views/pages/qrscan_ip.html"
        }).

        when("/qrscan_op", {
            templateUrl: "views/pages/qrscan_op.html"
        }).

        when("/sharepage", {
            templateUrl: "views/pages/sharepage.html"
        }).

        when("/sharepage_ip", {
            templateUrl: "views/pages/sharepage_ip.html"
        }).

        when("/sharepage_op", {
            templateUrl: "views/pages/sharepage_op.html"
        }).

        when("/wardlist", {
            templateUrl: "views/application/wardlist.html",
            controller: "ApplicationCtrl"

        }).
        when("/patientlist", {
            templateUrl: "views/application/patientlist.html",
            controller: "ApplicationCtrl"

        }).
        when("/modulelist", {
            templateUrl: "views/application/modulelist.html",
            controller: "ApplicationCtrl"

        }).
        when("/modulelisthistory", {
            templateUrl: "views/application/modulelisthistory.html",
            controller: "ApplicationCtrl"

        }).
        when("/handoverlist", {
            templateUrl: "views/application/handoverlist.html",
            controller: "ApplicationCtrl"

        }).
        when("/nursecare", {
            templateUrl: "views/application/nursecare.html",
            controller: "NurseCareCtrl"

        }).
        when("/nursecare", {
            templateUrl: "views/application/nursecare.html",
            controller: "NurseCareCtrl"

        }).
        when("/patientfeedback", {
            templateUrl: "views/application/patientfeedback.html",
            controller: "PatientFeedbackCtrl"

        }).

        when("/interimFeedback", {
            templateUrl: "views/application/interimFeedback.html",
            controller: "interimFeedback"

        }).
        when("/isr", {
            templateUrl: "views/application/isr.html",
            controller: "isr"

        }).
        when("/adf", {
            templateUrl: "views/application/adf.html",
            controller: "adf"

        }).
        when("/incident", {
            templateUrl: "views/application/incident.html",
            controller: "incident"

        }).
        when("/grievance", {
            templateUrl: "views/application/grievance.html",
            controller: "grievance"

        }).
        when("/patientfeedbackOp", {
            templateUrl: "views/application/patientfeedbackOp.html",
            controller: "PatientFeedbackCtrl"

        }).
        when("/patientfeedbackKannada", {
            templateUrl: "views/application/patientfeedbackkannada.html",
            controller: "PatientFeedbackCtrl"

        }).
        when("/intake", {
            templateUrl: "views/application/intake.html",
            controller: "IntakeCtrl"

        }).
        when("/patientfeedbackOp", {
            templateUrl: "views/application/patientfeedbackOp.html",
            controller: "PatientFeedbackCtrlOP"

        }).
        when("/handoverReport", {
            templateUrl: "views/application/handoverReport.html",
            controller: "TicketCtrl"

        }).
        when("/main_dashboard", {
            templateUrl: "views/application/main_dashboard/main_dashboard.html",
            controller: "TicketCtrl"

        }).
        when("/ticket_dashboard", {
            templateUrl: "views/application/dashboard/ticket_dashboard.html",
            controller: "TicketCtrl"

        }).
        when("/ticket_list_ip", {
            templateUrl: "views/application/dashboard/ticket_list_ip.html",
            controller: "ApplicationCtrl"

        }).
        when("/openticket_list", {
            templateUrl: "views/application/dashboard/openticket_list.html",
            controller: "TicketCtrl"

        }).
        when("/closeticket_list", {
            templateUrl: "views/application/dashboard/closeticket_list.html",
            controller: "TicketCtrl"

        }).
        when("/ticket_detail", {
            templateUrl: "views/application/dashboard/ticket_detail.html",
            controller: "TicketCtrl"

        }).
        when("/op_ticket_dashboard", {
            templateUrl: "views/application/op_dashboard/op_ticket_dashboard.html",
            controller: "TicketCtrl"

        }).
        when("/ticket_list_op", {
            templateUrl: "views/application/op_dashboard/ticket_list_op.html",
            controller: "ApplicationCtrl"

        }).
        when("/openticket_list", {
            templateUrl: "views/application/op_dashboard/openticket_list.html",
            controller: "TicketCtrl"

        }).
        when("/closeticket_list", {
            templateUrl: "views/application/op_dashboard/closeticket_list.html",
            controller: "TicketCtrl"

        }).

        when("/pcf_ticket_dashbaord", {
            templateUrl: "views/application/pcf_dashboard/pcf_ticket_dashbaord.html",
            controller: "TicketCtrl"

        }).
        when("/ticket_list_pcf", {
            templateUrl: "views/application/pcf_dashboard/ticket_list_pcf.html",
            controller: "ApplicationCtrl"

        }).
        when("/openticket_list", {
            templateUrl: "views/application/pcf_dashboard/openticket_list.html",
            controller: "TicketCtrl"

        }).
        when("/closeticket_list", {
            templateUrl: "views/application/pcf_dashboard/closeticket_list.html",
            controller: "TicketCtrl"

        }).

        when("/isr_ticket_dashbaord", {
            templateUrl: "views/application/isr_dashbaord/isr_ticket_dashbaord.html",
            controller: "TicketCtrl"

        }).
        when("/ticket_list_isr", {
            templateUrl: "views/application/isr_dashbaord/ticket_list_isr.html",
            controller: "ApplicationCtrl"

        }).
        when("/openticket_list", {
            templateUrl: "views/application/isr_dashbaord/openticket_list.html",
            controller: "TicketCtrl"

        }).
        when("/closeticket_list", {
            templateUrl: "views/application/isr_dashbaord/closeticket_list.html",
            controller: "TicketCtrl"

        }).

        when("/nursenotel1", {
            templateUrl: "views/application/nursenote/nursenotel1.html",
            controller: "NurseNotesCtrl"

        }).
        when("/nursenotel2", {
            templateUrl: "views/application/nursenote/nursenotel2.html",
            controller: "NurseNotesCtrl"

        }).

        when("/nursenotel3", {
            templateUrl: "views/application/nursenote/nursenotel3.html",
            controller: "NurseNotesCtrl"

        }).
        when("/vitalsigns", {
            templateUrl: "views/application/vitalsign.html",
            controller: "VitalSignsCtrl"

        }).
        when("/sink", {
            templateUrl: "views/application/sink.html",
            controller: "ApplicationCtrl"

        }).

        when("/updateapk", {
            templateUrl: "views/application/updateapk.html",
            controller: "ApplicationCtrl"

        }).

        when("/shareapk", {
            templateUrl: "views/application/shareapk.html",
            controller: "ApplicationCtrl"

        }).

        when("/dash_insights", {
            templateUrl: "views/application/dash_insights.html",
            controller: "ApplicationCtrl"

        }).

        when("/user_activity", {
            templateUrl: "views/user_activity_page/user_activity.html",
            controller: "TicketCtrl"

        }).

        when("/ip_report_page", {
            templateUrl: "views/user_activity_page/ip_report_page.html",
            controller: "TicketCtrl"

        }).

        when("/op_report_page", {
            templateUrl: "views/user_activity_page/op_report_page.html",
            controller: "TicketCtrl"

        }).

        when("/pcf_report_page", {
            templateUrl: "views/user_activity_page/pcf_report_page.html",
            controller: "TicketCtrl"

        }).

        when("/isr_activity", {
            templateUrl: "views/user_activity_page/isr_activity.html",
            controller: "TicketCtrl"

        }).

        when("/incident_activity", {
            templateUrl: "views/user_activity_page/incident_activity.html",
            controller: "TicketCtrl"

        }).

        when("/credits", {
            templateUrl: "views/pages/credits.html",
            controller: "EditApplicatioCtrl"

        })
        .otherwise("/", {
            templateUrl: "partials/404.html",
            controller: "PageCtrl"
        });
}]).run(['$rootScope', '$http', '$browser', '$timeout', "$route", "$location", "$window", function ($rootScope, $http, $browser, $timeout, $route, $location, $window) {
    $rootScope.youimage = 'dist/img/maleavatar.png';
    //localStorage.removeItem('ehandor');
    $rootScope.baseurl_main = 'https://staging.efeedor.com/api';
    $rootScope.baseurl_main_live = 'https://staging.efeedor.com/';
    $rootScope.baseurl = 'https://staging.efeedor.com';
    $rootScope.baseurl_login = 'https://staging.efeedor.com/login';
    $rootScope.weblink = 'http://staging.efeedor.com/ipfeedback';
    //$location.path('/');
    $rootScope.loginactive = true;
    $rootScope.activesubmenu = false;
    $rootScope.loader = false;
    $rootScope.TicketDepartment = 'IP';

    $rootScope.gotoqrpage = function () {
        $location.path('/qrscan_all');
    }
    $rootScope.gotosharepage = function () {
        $location.path('/share_all');
    }

    $rootScope.internetcheck = function () {
        if (!navigator.onLine) {
            $rootScope.internetstatus = true;
            $rootScope.loader = false;
            navigator.showToast('Internet Connection error');
            $rootScope.$apply();
            return false;
        } else {
            return true;
        }


        return true;
    };
    $rootScope.gohome = function () {
        $location.path('/profile');
    }

    $rootScope.go_scan = function () {
        $location.path('/qrscan_all');
    }

    $rootScope.go_share = function () {
        $location.path('/share_all');
    }

    //Module list
    $rootScope.handover = true;
    $rootScope.nurshingnotes = true;
    $rootScope.nurshingcare = true;
    $rootScope.intake = true;
    $rootScope.vital = true;


    setInterval(function () {

        //$rootScope.loader = false;
        $rootScope.$apply();
    }, 90000)

    setInterval(function () {
        $('.modal-backdrop').hide();

        $rootScope.$apply();
    }, 5000)

    $rootScope.logout = function () {
        $rootScope.loginactive = false;
        $rootScope.hidemenu();
        localStorage.removeItem('ehandor');
        $location.path('/login');
    }

    if (localStorage.getItem("feedbackstore")) {
        dataset = JSON.parse(localStorage.getItem("feedbackstore"));
        $rootScope.feedbackstored = dataset.length;

    } else {
        localStorage.setItem("feedbackstore", '[]');
    }
    if (localStorage.getItem("feedbackstore_OP")) {
        dataset = JSON.parse(localStorage.getItem("feedbackstore_OP"));
        $rootScope.feedbackstored_OP = dataset.length;

    } else {
        localStorage.setItem("feedbackstore_OP", '[]');
    }
    $rootScope.sinkdatafun = function () {
        var dataset = JSON.parse(localStorage.getItem("feedbackstore"));
        $rootScope.loader = true;
        $http.post($rootScope.baseurl_main + '/sinkdataip.php', dataset, { timeout: 20000 }).then(function (responsedata) {
            console.log(responsedata);
            $rootScope.loader = false;
            localStorage.setItem("feedbackstore", '[]');
            //$rootScope.logout();
            $rootScope.feedbackstored = 0;

        }, function myError(response) {
            console.log(responsedata);
            $rootScope.loader = false;
            alert('Internet Error Try Again');
        });

        $rootScope.sinkdatafun_OP();
    }

    $rootScope.sinkdatafun_OP = function () {
        var dataset = JSON.parse(localStorage.getItem("feedbackstore_OP"));
        $rootScope.loader = true;
        $http.post($rootScope.baseurl_main + '/sinkdata.php', dataset, { timeout: 20000 }).then(function (responsedata) {
            console.log(responsedata);
            $rootScope.loader = false;
            localStorage.setItem("feedbackstore_OP", '[]');
            //$rootScope.logout();
            $rootScope.feedbackstored_OP = 0;

        }, function myError(response) {
            $rootScope.loader = false;
            alert('Internet Error Try Again');
        });
    }


    $rootScope.gotosinkpage = function () {
        $location.path('/sink');
    }

    $rootScope.backtohomepage = function () {
        $location.path('/profile');
    }

    $rootScope.editprolink = function () {
        $location.path('/editbacktohomepage-profile2');
    }
    $rootScope.hidemenu = function () {
        $('#appinfunderline').removeClass('appinfline');
        $rootScope.activesubmenu = false;
        $('.control-sidebar-dark').removeClass('control-sidebar-open');

    }
    $rootScope.profilen = {};
    if (localStorage.getItem("ehandor")) {
        $rootScope.profilen = JSON.parse(localStorage.getItem('ehandor'));

        // console.log($rootScope.profilen);
    }

    $rootScope.setinit = function () {

        //VISHNU: ADDED FOR LOGO OFLINE
        if (localStorage.getItem("setting_data")) {
            $rootScope.setting_data = JSON.parse(localStorage.getItem("setting_data"));
            localStorage.setItem("android_apk", $rootScope.setting_data.android_apk || "");
        }
        // if (localStorage.getItem("setting_data")) {
        //     console.log('SETTING IS THERE');
        // }else{
        // 	$location.path('/setuppage');
        // }
        $rootScope.loginactive = false;
        //$location.path('/profile');
        if (localStorage.getItem("ehandor")) {
            // $rootScope.profilen = JSON.parse(localStorage.getItemget('ehandor'));
            // console.log($rootScope.profilen);
            $rootScope.loginactive = true;
            if (localStorage.getItem("setting_data")) {
                $location.path('/profile');
            } else {
                $location.path('/setuppage');
            }


        } else {
            $location.path('/login');
        }
    }


    $rootScope.setupapplication = function () {
        //$rootScope.loader = true;
        $http.get($rootScope.baseurl_main + '/ward.php', { timeout: 20000 }).then(function (responsedata) {
            //$rootScope.loader = false;
            //$scope.wardlist = responsedata.data;
            localStorage.setItem("wardIP", JSON.stringify(responsedata.data));
            localStorage.setItem("setting_data", JSON.stringify(responsedata.data.setting_data));
            $rootScope.setting_data = JSON.parse(localStorage.getItem("setting_data"));
            $rootScope.setupapplicationOP();

        },
            function myError(response) {
                $rootScope.loader = false;
                // alert('Internal server error');
            }
        );

    }



    $rootScope.setupapplicationOP = function () {
        //$rootScope.loader = true;
        $http.get($rootScope.baseurl_main + '/department.php', { timeout: 20000 }).then(function (responsedata) {
            //$rootScope.loader = false;
            //$scope.wardlist = responsedata.data;
            localStorage.setItem("wardOP", JSON.stringify(responsedata.data));
            $rootScope.loader = false;
            $rootScope.setupapplicationInterim();
        },
            function myError(response) {
                $rootScope.loader = false;
                // alert('Internal server error');
            }
        );

    }

    $rootScope.setupapplicationInterim = function () {
        //$rootScope.loader = true;
        $http.get($rootScope.baseurl_main + '/ward2.php', { timeout: 20000 }).then(function (responsedata) {
            //$rootScope.loader = false;
            //$scope.wardlist = responsedata.data;
            localStorage.setItem("wardINT", JSON.stringify(responsedata.data));
            $rootScope.loader = false;
            $rootScope.setupapplicationIsr();

        },
            function myError(response) {
                $rootScope.loader = false;
                // alert('Internal server error');
            }
        );

    }

    $rootScope.setupapplicationIsr = function () {
        //$rootScope.loader = true;
        $http.get($rootScope.baseurl_main + '/esr_wards.php', { timeout: 20000 }).then(function (responsedata) {
            //$rootScope.loader = false;
            //$scope.wardlist = responsedata.data;
            localStorage.setItem("wardISR", JSON.stringify(responsedata.data));
            $rootScope.loader = false;
            $rootScope.setupapplicationIncident();

        },
            function myError(response) {
                $rootScope.loader = false;
                // alert('Internal server error');
            }
        );

    }

    $rootScope.setupapplicationIncident = function () {
        //$rootScope.loader = true;
        $http.get($rootScope.baseurl_main + '/incident_wards.php', { timeout: 20000 }).then(function (responsedata) {
            //$rootScope.loader = false;
            //$scope.wardlist = responsedata.data;
            localStorage.setItem("wardINCIDENT", JSON.stringify(responsedata.data));
            $rootScope.loader = false;
            $rootScope.setupapplicationGrievance();

        },
            function myError(response) {
                $rootScope.loader = false;
                // alert('Internal server error');
            }
        );

    }

    $rootScope.setupapplicationGrievance = function () {
        //$rootScope.loader = true;
        $http.get($rootScope.baseurl_main + '/grievance_wards.php', { timeout: 20000 }).then(function (responsedata) {
            //$rootScope.loader = false;
            //$scope.wardlist = responsedata.data;
            localStorage.setItem("wardGRIEVANCE", JSON.stringify(responsedata.data));
            $rootScope.loader = false;

        },
            function myError(response) {
                $rootScope.loader = false;
                // alert('Internal server error');
            }
        );

    }
    $rootScope.setupapplicationAdf = function () {
        //$rootScope.loader = true;
        $http.get($rootScope.baseurl_main + '/adf.php', { timeout: 20000 }).then(function (responsedata) {
            //$rootScope.loader = false;
            //$scope.wardlist = responsedata.data;
            localStorage.setItem("wardADF", JSON.stringify(responsedata.data));
            $rootScope.loader = false;

        },
            function myError(response) {
                $rootScope.loader = false;
                // alert('Internal server error');
            }
        );

    }


    $rootScope.logo = function () {
        //$rootScope.loader = true;
        $http.get($rootScope.baseurl_main + '/ward.php', { timeout: 20000 }).then(function (responsedata) {
            //$rootScope.loader = false;
            //$scope.wardlist = responsedata.data;
            localStorage.setItem("logo", JSON.stringify(responsedata.data));
            $rootScope.loader = false;

        },
            function myError(response) {
                $rootScope.loader = false;
                // alert('Internal server error');
            }
        );

    }

    $rootScope.getcordinatorlist = function () {
        //$rootScope.loader = true;
        $http.get($rootScope.baseurl_main + '/cordinators.php', { timeout: 20000 }).then(function (responsed) {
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
    $rootScope.setupapplication();
    $rootScope.setupapplicationOP();




    $rootScope.userguid = true;
}]);
app.config(['$locationProvider', function ($locationProvider) {
    $locationProvider.hashPrefix('!');
}]);
app.config(['$qProvider', function ($qProvider) {
    $qProvider.errorOnUnhandledRejections(false);
}]);





// Share App Function
function shareApp(event) {
    event.preventDefault(); // Prevent default navigation

    var android_apk = localStorage.getItem("android_apk");

    // Debugging
    console.log("Sharing APK Path:", android_apk);

    if (!android_apk) {
        alert("No APK file found. Please check the app settings.");
        return;
    }

    // Show a temporary loader
    let loader = document.createElement("div");
    loader.style.position = "fixed";
    loader.style.top = "50%";
    loader.style.left = "50%";
    loader.style.transform = "translate(-50%, -50%)";
    loader.style.background = "rgba(0, 0, 0, 0.8)";
    loader.style.color = "#fff";
    loader.style.padding = "10px 20px";
    loader.style.borderRadius = "8px";
    loader.style.fontSize = "16px";
    loader.style.fontWeight = "bold";
    loader.style.display = "flex";
    loader.style.alignItems = "center";
    loader.style.gap = "10px";
    loader.style.zIndex = "9999"; // Ensure it appears on top
    loader.style.whiteSpace = "nowrap";

    // Add spinner
    let spinner = document.createElement("div");
    spinner.style.width = "16px";
    spinner.style.height = "16px";
    spinner.style.border = "3px solid #fff";
    spinner.style.borderTop = "3px solid transparent";
    spinner.style.borderRadius = "50%";
    spinner.style.animation = "spin 1s linear infinite";

    loader.appendChild(spinner);
    loader.appendChild(document.createTextNode("Preparing to share..."));
    document.body.appendChild(loader);

    // Add spinner animation
    let style = document.createElement("style");
    style.innerHTML = `@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`;
    document.head.appendChild(style);

    window.plugins.socialsharing.share(
        'Check out this amazing app!',  // Message
        'My App',  // Subject
        android_apk,  // APK file URL or path
        null,        // No file attachment
        function () { console.log('Shared successfully'); document.body.removeChild(loader); },
        function (error) { console.log('Error sharing:', error); document.body.removeChild(loader); }
    );
}












