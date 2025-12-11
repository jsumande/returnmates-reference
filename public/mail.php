<?php

  $EmailFrom = "nvielkdsbngo@mailinator.com";
  $EmailTo = "nvielkdsbngo@mailinator.com";
  $Subject = "Next BPO Contact Form";
  $Name = Trim(stripslashes($_POST['name']));
  $Email = Trim(stripslashes($_POST['email']));
  $Message = Trim(stripslashes($_POST['message']));

  // validation
  $validationOK=true;
  if (!$validationOK) {
    print "<meta http-equiv=\"refresh\" content=\"0;URL=error.htm\">";
    exit;
  }

  // prepare email body text
  $Body = "";
  $Body .= "Name: ";
  $Body .= $Name;
  $Body .= "\n";
  $Body .= "Email: ";
  $Body .= $Email;
  $Body .= "\n";
  $Body .= "Message: ";
  $Body .= $Message;
  $Body .= "\n";

  // send email
  if ( !empty($_POST['name']) || !empty($_POST['email']) || !empty($_POST['message']) ) {
    $success = mail($EmailTo, $Subject, $Body, "From: <$EmailFrom>");
  }

  // redirect to success page
  if (isset($success)) {
    print "<meta http-equiv=\"refresh\" content=\"0;URL=contact.html?sent\">";
  } else {
    print "<meta http-equiv=\"refresh\" content=\"0;URL=contact.html\">";
  }

?>

