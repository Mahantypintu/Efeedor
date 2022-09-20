app.controller('ProfileCtrl', function($rootScope, $scope, $http, $location, $window) {
    $window.setTimeout(function() {
        $(window).scrollTop(0);
    }, 0);
    $rootScope.headerPage = '';

    $scope.loginvar = {};
    $scope.loginvar.userid = '';
    $scope.loginvar.password = '';
    $scope.profiled = {};
	
	$('#userid').on('focus', function() {
		document.body.scrollTop = $(this).offset().top - 120;
	});
	

    $scope.register = function() {
        var intstatus = $rootScope.internetcheck();
        if (intstatus == false) {
            return false;
        }

        $scope.userprofile.provider = 'web';
        if ($scope.userprofile.password != $scope.userprofile.confirmpassword) {
            $scope.siguperror = 'Password does not match the confirm password.';
            return false;
        }
        $rootScope.loader = true;
        $http.post($rootScope.baseurl_main + 'registration/register', $scope.userprofile).then(function(responsedata) {
            var response = responsedata.data;
            $rootScope.loader = false;
            if (response.status === 'fail') {
                $scope.siguperror = response.message;
            } else if (response.status === 'success') {
                $rootScope.sigupmessage = response.message;
                $location.path('/registration-success')
            }

        });
    }
	$scope.googleLinkOpen = function() {
        var ref = cordova.InAppBrowser.open('http://search.google.com/local/writereview?placeid=ChIJNfBq064VrjsRo71_JkWSdeU','_system', 'location=no');
    }

    $scope.signup = function() {
        $location.path('/sigup')
    }

   $scope.login = function() {
        /*var intstatus = $rootScope.internetcheck();
        if (intstatus == false) {
            return false;
        }*/
        $rootScope.loader = true;
		
        $http.post($rootScope.baseurl_main + '/login.php', $scope.loginvar, {timeout:20000}).then(function(responsedata) {
            if (responsedata.status == 200) {
                var response = responsedata.data;
                $rootScope.loader = false;
                $rootScope.profilen = response;
				$rootScope.adminId = $rootScope.profilen.userid;
                $scope.profiled = $rootScope.profilen;
                localStorage.setItem("ehandor", JSON.stringify(response));
                if (response.status === 'fail') {
                    $scope.loginerror = response.message;
                } else if (response.status === 'success') {
                    $rootScope.loginactive = true;
                    $location.path('/profile')

                }
            } else {
                $scope.loginerror = 'Some error happend';
                $rootScope.loader = false;
            }
        }, function errorCallback(responsedata) {
			if(localStorage.getItem('cordinator')){
				$scope.cordinatorlist =  JSON.parse(localStorage.getItem('cordinator'));
				if($scope.cordinatorlist){
					if($scope.cordinatorlist.cordinators){
						if($scope.cordinatorlist.cordinators.length > 0){
							
							angular.forEach($scope.cordinatorlist.cordinators, function(value, key) {
								console.log(value);
								//alert(value.guid);
								if((value.guid.toLowerCase() == $scope.loginvar.userid.toLowerCase() && value.password == $scope.loginvar.password)){
								//	alert(2);
									value.userid =$scope.loginvar.userid; 
									$rootScope.profilen = value;
									
									$rootScope.adminId = $rootScope.profilen.userid;
									$scope.profiled = $rootScope.profilen;
									localStorage.setItem("ehandor", JSON.stringify(value));
									$rootScope.loginactive = true;
									$location.path('/profile');
								}
							});
						}
					}
				}
			}else{
				$scope.loginerror = 'Internet Connection error';
			}
			$rootScope.loader = false;
		});
    }


    $scope.actiavetecode = false;
    $scope.forgotvar = {};
    $scope.forgotpwdfun = function() {
        var intstatus = $rootScope.internetcheck();
        if (intstatus == false) {
            return false;
        }
        $roorScope.loader = true;
        $http.post($rootScope.baseurl_main + 'registration/resetpassword', $scope.forgotvar).then(function(responsedata) {
            var response = responsedata.data;
            $roorScope.loader = false;
            if (response.status == 'success') {
                $scope.actiavetecode = true;

            } else {
                $scope.forgoterror = response.message;
                return false;
            }
        });
    }

    $scope.forgotpasswordsec = function() {
        var intstatus = $rootScope.internetcheck();
        if (intstatus == false) {
            return false;
        }
        $roorScope.loader = true;
        $http.post($rootScope.baseurl_main + 'registration/resetpasswordcmp', $scope.forgotvar).then(function(responsedata) {
            var response = responsedata.data;
            $rootScope.loader = false;
            if (response.status == 'success') {
                $scope.actiavetecode = false;
                $scope.forgotvar = {};
                $location.path('/login');
            } else {
                $scope.forgoterror2 = response.message;
                return false;
            }
        });
        //$scope.actiavetecode = false;
    }
	 $scope.goward = function() {
        $location.path('/profile');
    }



});
