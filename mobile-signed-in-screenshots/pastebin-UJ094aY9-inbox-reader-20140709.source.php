<?PHP
//Created by triston220.
//For RBXDev

define("USERNAME", 'USERNAME');
define("PASSWORD", 'PASSWORD');
define("PAGES", 1);
define("APIKEY", 'APIKEY');

if (!(isset($_GET['key']) && urldecode($_GET['key']) == APIKEY)){

	exit(json_encode(array("Error" => "Missing or incorrect API Key")));
}

function curl($url, $post=false, $cookie=false){
	$ch = curl_init();
	curl_setopt ($ch, CURLOPT_URL, $url );
	curl_setopt ($ch, CURLOPT_HEADER, 0);
	curl_setopt($ch, CURLOPT_REFERER, $url);
	curl_setopt($ch, CURLOPT_ENCODING, 'gzip,deflate');
	curl_setopt($ch, CURLOPT_AUTOREFERER, true);
	curl_setopt($ch, CURLOPT_TIMEOUT, 60);
	curl_setopt ($ch, CURLOPT_RETURNTRANSFER, 1);
	curl_setopt($ch, CURLOPT_SSL_VERIFYPEER, false);
	
    $agent = "Mozilla/5.0 (Windows; U; Windows NT 5.0; en-US; rv:1.4) Gecko/20030624 Netscape/7.1 (ax)";
    curl_setopt($ch, CURLOPT_USERAGENT, $agent);
    if($cookie){
    curl_setopt($ch, CURLOPT_COOKIEFILE, $cookie);
    curl_setopt($ch, CURLOPT_COOKIEJAR, $cookie);
    }
        
    if($post){
    	curl_setopt($ch, CURLOPT_POST, true);
    	curl_setopt($ch, CURLOPT_POSTFIELDS, $post);
    }
    
    return  curl_exec ($ch);
}

function CheckIfLoggedIn(){
	$UserInfo = curl("http://www.roblox.com/mobileapi/userinfo", false, USERNAME);

	$Data = json_decode($UserInfo);

	if($Data){
		return true;
	}else{
		return false;
	}

}

function Login(){
	file_put_contents(USERNAME, '');
	$Login = curl('https://m.roblox.com/Login', ('UserName=' . USERNAME . '&Password=' . PASSWORD), USERNAME);
	if (stristr($Login, 'Object moved')){
		return true;
	}else{
		return false;
	}
}

function GetPMS(){

$TotalRows = PAGES * 15; //Roblox shows 15 messages per page
$CurrentRow = 0;
$dom = new DOMDocument;
$UnreadMessages = array();
$Messages = array(); //SENDER, SUBJECT, MESSAGE
while($CurrentRow < $TotalRows){
	$dom->loadHTML(curl("http://m.roblox.com/messages-page?startRow=$CurrentRow", false, USERNAME));
	$messages = $dom->getElementsByTagName('li');

	foreach ($messages as $message) {
		if ($message->getAttribute('class') == 'unread-message'){
        		$children = $message->getElementsByTagName('a');
        		foreach($children as $child){
        			$UnreadMessages[] = str_replace('/messages/', '', $child->getAttribute('href'));
        		}
		}
		
	}
	$CurrentRow = $CurrentRow + 15;	
}
if (count($UnreadMessages) == 0){

	exit(json_encode(array("Error" => "No unread messages")));
}
$Sender = '';
$Subject = '';
$Message = '';
foreach($UnreadMessages as $MessageID){
	$Content = curl("http://m.roblox.com/messages/$MessageID", false, USERNAME);

	$dom->loadHTML($Content);

	$H3 = $dom->getElementsByTagName('h3');
	foreach($H3 as $node){
		if (strstr($node->nodeValue, 'From: ')){
			//str_replace(search, replace, subject)
			$Sender = str_replace('From: ', '', $node->nodeValue);
		}elseif($node->getAttribute('class') == 'no-margin'){
			$Subject = $node->nodeValue;
		}
	
	}
	$P = $dom->getElementsByTagName('p');
	$Message = $P->item(1)->nodeValue;
	$Messages[] = array('Sender' => $Sender, 'Subject' => preg_replace( "/\r|\n/", "", $Subject), 'Message' => preg_replace( "/\r|\n/", "\n", $Message));
}
echo json_encode((OBJECT)$Messages);
}



if (!CheckIfLoggedIn()){
	if (!LogIn()){
		exit(json_encode(array('Error' => 'Could not log in.')));
	}
}


GetPMs();

?>